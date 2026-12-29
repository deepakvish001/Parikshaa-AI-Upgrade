## Samasya

**Kisi bhi chart ko kisi bhi format mein likho, har jode ke liye alag method ke bina.**

```text
Input                 Output
10                    yes
bar north sales       yes
share south visits    yes
row north a 3         yes
row north b 4         sales:a=3,b=4
row south a 1         visits;a;33;b;66
row south b 2
line paper
csv screen
export north paper
export south screen
```

Bar chart line canvas par 3 aur 4 draw karta hai. Share chart csv canvas par 33 aur 66 draw karta hai, kyunki 1 aur 2, 3 ke hisse hain.

## Samasya samjho

- Kaun se marks hain aur kitne bade, ye chart tay karta hai.
- Title aur marks text mein kaise dikhenge, ye canvas tay karta hai.
- Exporter unhe sirf milata hai: naya canvas, draw, finish.

> **Note:** Dono taraf `Canvas` par tiki hain, ek doosre par nahi. Is shape ko aksar bridge kehte hain.

## Hal tak pahuncho

### Example 1: naye format mein cricket score

Running chart mein rows 5 aur 2 hain. Line canvas par wo title, 5, 7 kehta hai. Ek naya format jo sirf sabse bada mark rakhta hai, wahi teen calls sunta hai aur 7 ka label deta hai. Kisi class ko doosre ke liye badalna nahi pada.

**Kyun ye example?** Ek taraf ki ek nayi class doosri taraf ki saari classes ke saath turant chal gayi.

### Brute force

Har chart ko har format ke liye ek method do aur dono ki class dekhkar chuno. Do aur do se chaar bante hain, paanch aur paanch se pachchees, aur baahar se koi ek bhi nahi jod sakta.

### Optimal

`drawOn` sirf `Canvas` se baat kare, aur har format ko ek canvas class do jo suni hui baatein jama kare. `Exporter` do map rakhta hai, har export ke liye naya canvas leta hai aur `finish()` deta hai. `exportAll` judne ke order mein har format ke liye `export` call karta hai.

```text
                      Exporter
              0..* /            \ 0..*
        «interface»              «interface»
           Chart                    Format
        add, drawOn               newCanvas
             \                       /
        uses  \     «interface»     / makes
               -->     Canvas    <--
                title, mark, finish

  charts:  BarChart, ShareChart, RunningChart (the program's)
  formats: LineFormat, CsvFormat, TagFormat, PeakFormat
           (the last two are the program's)
```

## Code likho

Ek `Exporter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for an export of m marks hai aur extra space O(m) hai.

Aam galti: Format mein ek hi canvas rakhe rehna. Pehla export sahi dikhta hai, aur doosre mein pehle ke marks bhi aa jaate hain. Canvas mein ek export ki state hoti hai, isliye har export ko apna chahiye.

**Jab do parivaar badhte hon, to unhe ek chhote interface par milne do.**
