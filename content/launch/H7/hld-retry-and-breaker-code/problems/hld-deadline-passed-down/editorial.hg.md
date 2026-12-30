## Samasya

**Har server apne steps tabhi tak kare jab tak caller jawab ka istemaal kar sakta hai, aur agle server ko bataye ki wo kitna samay hai.**

```text
Input                                Output
6                                    ok 90 order:120 menu:100 wallet:60
5                                    late 50 order:60 menu:40
server menu 900 0 20
server wallet 40 0 30
server order 0 0 10 menu 10 wallet
ask 120 order
ask 60 order
```

120 ms me se pehla work 10 leta hai aur `menu` tak aane jaane me 10 aur, isliye `menu` ko 100 milte hain. Uske lautne aur agle work ke baad 70 bachte hain, aur `wallet` ko 60 milte hain.

## Samasya samjho

- `left` samay ki lambai hai, koi pal nahi. Har ghadi par uska matlab ek hi hai.
- Plan wala `need` tay karta hai ki work shuru ho ya nahi; ghadi batati hai ki sach me kitna laga.
- `False` turant upar jaata hai. Khoyi hui request ke liye koi kaam nahi karta.

> **Note:** Program ke paas kaam ko beech me rokne ka tareeka nahi hai. Isliye jaanch har step se pehle hai, aur ek baar aakhir me.

## Hal tak pahuncho

### Example 1: kuch calls aur ek dheema server

`hop` 5 aur `left` 100 lo. Pehli call 90 lekar jaati hai. Wahan 20 ms lagne chahiye the par 60 lage, to raaste ke saath 70 gaye. Ab 30 bache hain, aur agle server ko 20 milte hain. Use 25 chahiye to wo turant mana karta hai, aur phone ko 80 ms par "late" pata chalta hai.

**Kyun ye example?** Jis server ko phir se 90 mile, wo apne 25 ms kaam karta, jabki phone ke paas kaam aur raasta milakar sirf 30 bache hain.

### Brute force

Sabke liye ek sahi ghadi ho to har budget ek tay pal hai, aur calls par stack se chal sakte hain. Kaagaz par aasaan hai, par asli servers ke paas aisi saajhi ghadi nahi hoti.

### Optimal

Shuru me apni ghadi ek baar padho. Har step se pehle bacha hua samay `left` minus beeta hua samay hai, aur sirf ek hi ghadi ke antar kaam aate hain. Work ko usme se `need` chahiye. Call ko dono taraf ka raasta aur doosri taraf ke liye kam se kam 1 ms chahiye.

## Code likho

Input padho, `handle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps) per server reached hai aur extra space O(1) per server reached hai.

Aam galti: Har call ko wahi tay samay dena. Tab har server apna vaada nibhata hai, phir bhi sab milkar user ke intezaar se kai guna zyada lete hain. Load me servers zyadatar un jawabon me lage rehte hain jinhe koi nahi padhta.

**Jo samay bacha hai wahi aage do, aur kaafi na ho to ruk jao.**
