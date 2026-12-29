## Samasya

**Saari reports ke liye ek frame likho, aur har report sirf apna title aur body laaye.**

```text
Input                   Output
7                       == sales ==
sale chai 20            1. chai 30
sale samosa 15          2. samosa 15
sale chai 10            -- 2 lines --
print sales             == absent ==
class asha ravi meera   1. asha
present ravi            2. meera
print absent            -- 2 lines --
```

`chai` 20 + 10 hai, `samosa` 15, isliye sales ki body mein do lines hain. `ravi` aa gaya, to do naam absent rehte hain. Dono ka frame ek hi method se aata hai.

## Samasya samjho

- `render()` frame jaanta hai, bachcha apna content, aur koi doosre ke andar nahi jhaankta.
- `title()` aur `body()` abstract hain kyunki parent ke paas unka koi sahi jawab nahi.
- Body chhapte waqt banti hai, isliye hamesha sabse nayi haalat dikhati hai.

> **Note:** Parent ka jo method abstract steps ko call kare use template method kehte hain.

## Hal tak pahuncho

### Example 1: ek dukaan, ek bikri aur phir do aur

`idli` 5 mein bika aur chhapa: `1. idli 5`. Phir `chai` 7 mein aur `idli` phir 5 mein. Agla print `1. idli 10` aur `2. chai 7` dikhata hai, kyunki `idli` pehle bika tha.

**Kyun ye example?** Doosra print usi frame mein nayi body dikhata hai.

### Brute force

Har class mein poora `render()` likho. Tab frame do jagah hai, aur aakhri line badalni ho to har copy mein badalni padti hai. Kisi aur ki report, jaise `VisitsReport`, ke paas sirf title aur body hai, to wo kuch nahi chhaapti.

### Optimal

`render()` ko abstract class mein rakho. Wo body ek baar maangta hai, variable mein rakhta hai, lines par number lagata hai aur unhe ginta hai. Bachchon mein lines ya numbers ki koi baat nahi. Nayi report matlab do chhote methods, aur frame ek hi jagah badalta hai.

```text
                «abstract»
                  Report
     render()  = frame around title() and body()
     title()*    body()*          (* abstract)
        ^            ^              ^
        |            |              |
  SalesReport   AbsentReport   VisitsReport
  addSale       present        (the program's)
```

## Code likho

Ek `Report` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a report hai aur extra space O(n) hai.

Aam galti: `body()` do baar call karna, ek baar chhaapne ko aur ek baar ginne ko. Apni classes par kisi ko pata nahi chalta. Jo body dheemi ho ya apni calls gine, uspar galat hai. Naamon ki bhi copy rakho, caller ki list nahi.

**Frame parent ka hai, khaali jagah bachcha bharta hai.**
