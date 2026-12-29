## Samasya

**Padhna, nikaalna aur print karna alag karo, taaki naya roop sirf ek chhoti class maange.**

```text
Input               Output
6                   asha total 210 percent 70 pass
row asha 70 80 60   asha 70% pass
long 1              ravi 25% fail
short 1             210 asha pass
row ravi 20 25 30
short 2
board 1
```

Sheet 1 mein 3 papers ke 210 marks hain, yaani 70 percent. Long, short aur board line, teeno usi ek object se poochti hain.

## Samasya samjho

- Row kaisi dikhti hai, ye sirf `SheetReader` jaanta hai.
- Number 33 sirf `MarkSheet` jaanti hai.
- Printer apni line mein words ka kram jaanta hai, aur kuch nahi.

> **Note:** Board printer kisi aur ne likha hai, aur wo chalta hai kyunki wo `total()` pooch sakta hai, use text ki line todni nahi padti.

## Hal tak pahuncho

### Example 1: do papers wala class test

Marks 90 aur 30 lo. Total 120 hai aur percent 60. Sabse chhota mark 30 hai, isliye `passed()` false hai. Long line `fail` par khatam hoti hai, aur short bhi.

**Kyun ye example?** 60 percent achha lagta hai, isliye jis printer ka apna pass niyam ho wo yahan doosra word chhaapega.

### Brute force

Short line ke liye purane function ki copy banao. Ab row do jagah todi jaati hai aur pass ka niyam do jagah likha hai. Jab school pass mark 35 karega, ek copy chhoot jaayegi.

### Optimal

Har line se poocho ki wo kis wajah se badlegi. Row ka naya format sirf reader ko badalta hai, naya pass niyam sirf sheet ko, naya roop sirf printer ko. Jo lines alag wajah se badalti hain wo alag classes mein rehti hain, aur beech ki sheet unhe jodti hai.

```text
 row of text               «interface»
     |                     SheetPrinter
     v                      show(sheet)
 SheetReader                ^    ^    ^
  read(row)                 |    |    |
     | makes      LongPrinter    |    BoardPrinter
     v                    ShortPrinter  (the program's)
 MarkSheet <---------------- asks ----------+
  name, total, percent, passed
```

## Code likho

Ek `MarkSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a line hai aur extra space O(m) hai.

Aam galti: Printer ke andar percent dekhkar `pass` phir se nikaalna, kyunki percent paas mein hi hai. Phir do printer ek hi student ke baare mein alag baat kehte hain.

**Padhna, nikaalna aur print karna badalne ki teen wajah hain, isliye unhe teen ghar do.**
