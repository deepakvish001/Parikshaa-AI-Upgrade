## Samasya

**Stations ko aise kaise jodein ki can tabhi khinchein jab result maanga jaaye?**

```text
Input       Output
5 2 3       18 2
3 8 1 9 6   19 4
over 5      16 5
add 10
```

Pehli request 3 khinchti hai, jo reject hota hai, phir 8, jo 18 banta hai. Agli 1 aur 9 khinchti hai. Aakhri 6.

## Samasya samjho

- Har request ke baad khinchi ginti batati hai ki source kahan tak padha gaya.
- Stations diye order mein chalte hain, to `add` se pehle `over` aur baad mein `over` alag hain.

> **Note:** khatam `first` station dobara maangne se pehle ruke.

## Hal tak pahuncho

### Example 1: do filter aur ek counter

Can `2 7 4`, pehle `over 3` phir `every 2`. Ek request `every` tak aati hai, wo `over` se maangta hai, jo 2 khinch kar reject karta hai, phir 7 aage bhejta hai. `every` ek ginta hai aur phir maangta hai; `over` 4 khinchta hai, `every` do ginta hai aur 4 deta hai. Ek result ke liye teen can khinche.

**Kyun ye example?** isse dikhta hai ki request line mein ulti disha mein chalti hai.

### Brute force

Har station ko function do jo pichhle ko tab tak call kare jab tak can na mile. Chalta hai, par har counter aur end flag tumhe khud rakhna padta hai.

### Optimal

Har station ke liye ek generator function likho, jisme pichhle station par `for` loop ho. `build` `source` ko har station ke liye ek baar lapet kar aakhri wrapper return kare. Generator function apna `x` aur counter khud rakhta hai. `first` aakhri `yield` ke turant baad return kare.

## Code likho

Input padho, `build` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) * s) hai aur extra space O(s) hai.

Aam galti: loop ke andar generator expressions likhna, jo sab aakhri `x` padhte hain.

**Pipeline end se khinchi jaati hai, shuru se dhakeli nahi.**
