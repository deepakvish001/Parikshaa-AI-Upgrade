## Samasya

**Pool se har scoresheet jodwa kar totals order mein wapas kaise lein, chahe koi sheet phati ho?**

```text
Input       Output
3           11 -1 12
3 4 6 1     0
2 2 -1
4 0 0 6 6
```

Pehli sheet 4 + 6 + 1 = 11 deti hai. Doosri sheet doosri ball par throw karti hai, to wo -1 hai. Teesri 12 deti hai. Pool ke bahar koi ball nahi padhi gayi.

## Samasya samjho

- Totals ka order innings ka order hai, helpers ke khatam hone ka nahi.
- Ek phati sheet baaki ko kharab nahi karni chahiye.

> **Note:** `Callable` `Runnable` se alag hai: wo value return karta hai aur throw kar sakta hai.

## Hal tak pahuncho

### Example 1: do acchi sheets ke beech ek phati

Sheets 1, 2, phir ek phati, phir 5 lo. Teen tasks submit karo aur teen futures rakho. Pehla `get()` wait karke 3 deta hai. Doosra `ExecutionException` deta hai, jise catch karke -1 likhte ho. Teesra 5 deta hai, kyunki catch sirf doosri call par tha.

**Kyun ye example?** isse dikhta hai ki try ki jagah tay karti hai ki ek failure kitna bigadta hai.

### Brute force

Main thread ka saada loop andar try ke saath wahi numbers deta hai, par teeno helpers kabhi kaam nahi karte, aur program har ball ko pool ke bahar padhi ginta hai.

### Optimal

Pehle saare tasks submit karo, har innings ka ek, taaki helpers saath kaam kar sakein, aur futures ko usi order mein list mein rakho. Phir list par chalo aur `get()` call karo, jo us task ke poora hone tak rukta hai. Har `get()` ke aas paas apna `try` lagao. List ka order output ka order deta hai, chahe pehle koi bhi khatam ho.

## Code likho

Input padho, `totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total balls) hai aur extra space O(t) hai.

Aam galti: results ko khatam hone ke order mein padhna, ya poore loop par ek hi `try` lagana.

**Sab submit karo, phir ek ek get karo, har ek ka apna catch.**
