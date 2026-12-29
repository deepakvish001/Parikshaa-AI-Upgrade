## Samasya

**Kai phones ko bina ek doosre ka intezaar kiye type karne do, aur phir bhi sabko ek text par lao.**

```text
Input       Output
7           [chat]
2 cat       [chats]
ins 1 1 h   [chats]
ins 2 3 s   [chats]
up 1        final
up 2        [chats]
down 1 2    [chats]
down 2 1    [chats]
```

Phone 2 ne apna `s` `cat` ke 3 par type kiya. Server par `h` pehle se aa chuka hai, isliye wahi jagah ab 4 hai. Is kadam ke bina server `chast` dikhata.

## Samasya samjho

- Position sirf us text ke liye sach hai jis par wo bani thi. `transform` use doosre text par le jaata hai.
- Ek kram server deta hai. Phone apne shabd turant dikhata hai aur doosron ke shabd unke aas-paas bithata hai.
- Ek phone ka ek hi badlaav ek waqt me raaste me hota hai. Isliye server ko kabhi kisi badlaav ko usi phone ke pehle wale ke paar nahi likhna padta.

> **Note:** Jo badlaav `"none"` ban gaya, wo bhi rakha jaata hai aur wapas aata hai. Uska phone phir bhejne se pehle usi ka intezaar karta hai.

## Hal tak pahuncho

### Example 1: ek aane wala badlaav, intezaar me do

Phone 1 par `abc` hai. Wo 0 par `x` type karta hai aur phir `b` delete karta hai, jo ab 2 par hai: `xac`. Ab phone 2 ka 3 par `y` ka insert aata hai. `x` ke paar wo 4 banta hai, delete ke paar 3: screen `xacy` dikhati hai. Intezaar karta `x` 0 par aur delete 2 par rehta hai, kyunki dono `y` se pehle hain.

**Kyun ye example?** Har kadam dono taraf ko sirf ek badlaav se khiskata hai, aur `transform` ko kabhi do se zyada badlaav nahi dikhte jo ek hi text par bane hon.

### Brute force

Letters ko number do, doosra badlaav karo, aur dekho jagah kahan gayi; har baar kuch aane par poori screen naye sire se banao. Sahi hai, par har aane wale badlaav par intezaar karte har badlaav ke liye notice ki lambai jitna kharch hota hai.

### Optimal

`transform` ko chaar chhote cases me likho aur chhote texts par har jodi dono taraf se jaancho. `place` me un badlaavon se guzro jo phone ne nahi dekhe the. `arrived` me intezaar karte badlaavon ke saath chalo: intezaar wale ko aane wale ke paar likho aur aane wale ko intezaar wale ke paar, dono apne purane roop se.

## Code likho

Input padho, `transform` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per transform, O(waiting changes) per arrival hai aur extra space O(changes) hai.

Aam galti: Barabari ka faisla is se karna ki doosra kaun aaya. Server aur phone ko dono badlaav ulte kram me milte hain, isliye har ek alag badlaav khiskata hai. Niyam aisi cheez par ho jo dono taraf ko pata ho, yahan phone ka number.

**Kram ek server tay kare, aur `transform` do badlaavon ko kisi bhi taraf se milne par ek hi text de.**
