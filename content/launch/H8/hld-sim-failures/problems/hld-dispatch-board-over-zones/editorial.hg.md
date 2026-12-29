## Samasya

**Tay karo har zone me kitne servers hon taaki peak saare zones ke saath bhi uthe aur ek zone ke bina bhi, aur jawab ka samay aur budget limit me rahein.**

```text
Input
2
{"calls": 3000, "server_rps": 1000, "price": {"a": 20, "b": 22, "c": 30}, "zone_fee": 10, "ms": {"a": 4, "b": 6, "c": 5}, "limit_ms": 6, "budget": 175}
{"calls": 3000, "server_rps": 1000, "price": {"a": 20, "b": 22, "c": 30}, "zone_fee": 10, "ms": {"a": 4, "b": 6, "c": 5}, "limit_ms": 6, "budget": 170}

Output
{"a": 2, "b": 2, "c": 2}
normal:ok zone_lost:ok answer_ms:ok cost:ok
null
no design
```

Har zone me do servers se kul chhe hote hain, to har ek 50% busy hai. Ek zone jaane par chaar bachte hain, 75% par, aur daam 174 hai.

## Samasya samjho

- Kitne servers bache ye maayne rakhta hai, kitne zones bache ye nahi.
- Zone me pehla server aate hi uski fee lag jaati hai.
- Ausat samay paas wale zones ki taraf kheenchta hai, daam saste zones ki taraf.

> **Note:** Khaali zone chalega. Teesra zone mehenga ho to do poore zones bhi sahi jawab hain.

## Hal tak pahuncho

### Example 1: paanch servers bachne chahiye

Maan lo koi bhi ek zone jaane ke baad 5 servers bachne chahiye. Do zones me 5 aur 5 lagenge, yaani 10. Teen zones me 3, 3 aur 2 kaafi hain: 3 wala zone jaaye to theek 5 bachte hain. Ye 8 servers hain, par ek fee zyada.

**Kyun ye example?** Do servers bache aur ek fee badhi, isliye faisla daam karte hain, koi rata hua niyam nahi.

### Brute force

0 se 40 ke teen loops ek case me 68921 designs banate hain, aur har ek fractions se simulate hota hai. 50 cases me ye bahut dheema hai.

### Optimal

Pehle do number nikaalo: saare zones chalte hon to peak ke servers, aur ek zone jaane ke baad bachne wale servers. Phir a aur b par loop chalao. Poora board, a ka jaana aur b ka jaana, teeno ek sabse chhota c dete hain. Ausat samay c me aur servers maang sakta hai jab wo zone limit se tez ho. Jo sabse chhota c sab limits me rahe use lo aur sabse sasta design yaad rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(41²) per case hai aur extra space O(1) hai.

Aam galti: Har zone me barabar servers rakhna. Barabar lagta hai, par mehenge ya dheeme zone par bhi utna hi kharch hota hai jitna achhe par.

**Size unka tay karo jo zone jaane ke baad bachenge, unka nahi jo sab theek hone par chal rahe hain.**
