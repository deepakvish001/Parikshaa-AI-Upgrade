## Samasya

**Zones, servers, timeout aur tries ek saath chuno, taaki ek zone band hone par bhi payments samay par poori hon, budget ke andar.**

```text
Input
2
{"payments": 100, "answers": [[200, 60], [500, 90], [2000, 98]], "copy_ms": 20, "gap_ms": 100, "wait_ms": 3000, "paid_of_10000": 9900, "bank_calls": 150, "workers": 10, "server_price": 10, "zone_price": 30, "budget": 180}
{"payments": 100, "answers": [[200, 60], [500, 90], [2000, 98]], "copy_ms": 20, "gap_ms": 100, "wait_ms": 1000, "paid_of_10000": 9900, "bank_calls": 150, "workers": 10, "server_price": 10, "zone_price": 30, "budget": 1000}

Output
{"zones": 2, "servers": 6, "timeout_ms": 500, "tries": 2}
paid:ok wait:ok bank:ok workers:ok cost:ok
null
no design
```

500 ms ke do tries 99% tak pahunchte hain. Unhe 37.2 busy workers chahiye, isliye bache hue ek zone me 6 servers hone chahiye.

## Samasya samjho

- Timeout teen baatein tay karta hai: kitni calls katti hain, driver kitna rukta hai aur workers kitni der ruke rehte hain.
- Retry bank ke liye nayi call hai aur servers ke liye naya kaam.
- Ek zone aur lene par uska daam aur ek copy lagti hai, par har zone ka reserve chhota ho jaata hai.

> **Note:** Ek zone band hone par sirf workers gine jaate hain. Baaki zarooratein us par nirbhar nahi hain.

## Hal tak pahuncho

### Example 1: samay se busy workers

Maan lo har second 200 payments aati hain aur har ek worker ko aadha second rokti hai. Tab har pal 100 workers busy hain. Bank dheema ho jaaye aur ek payment 2 second le, to 400 busy hain, bina ek bhi payment badhe.

**Kyun ye example?** Isi tarah dheema partner ek theek gateway ko gira deta hai. Rukne ka samay chhota timeout hi rakhta hai.

### Brute force

Ranges me 4 zones, 50 timeouts, 5 tries aur 100 server counts hain: ek gateway ke liye 1,00,000 design.

### Optimal

Pehle teen number chalao aur chautha nikaalo. Timeout ke liye sirf `answers` ki rows maayne rakhti hain, kyunki agli row tak pahunche bina zyada rukna workers ko bekaar rokta hai. Zyada se zyada 3 guna 8 guna 5 jode bachte hain. Har ek ke liye `paid`, `wait` aur `bank` haan ya na kehte hain. Phir ausat ruka samay busy workers deta hai, aur ek bhaag, upar round karke, har zone ke servers. Sabse sasta rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(zones · rows · tries) hai aur extra space O(1) hai.

Aam galti: Timeout pehle andaaze se rakhna aur servers baad me ginna. Bada timeout bank ke liye achha lagta hai, par wo workers ko bhar deta hai aur doosre try ka samay nahi chhodta.

**Timeout capacity ka faisla hai, sirf sabr ka nahi.**
