## Samasya

**Nested repeats wale gaane ka k-wa note batao.**

```text
Input        Output
7            c
2(ab)3(cd)
```

`2(ab)` 4 notes bajata hai, to 7 me se 3 baaki. `3(cd)` 6 notes ka hai, to note iske andar hai. `cd` ki copies me jagah 3 ek copy ki jagah 1 hai, yaani letter c.

## Samasya samjho

- Count sirf uske theek baad wale bracket par lagta hai.
- Count me kai digits ho sakte hain.
- Gaana `k` se pehle khatam ho to `-` print hota hai.

> **Note:** Bajne wala gaana kisi memory se bhi lamba ho sakta hai, isliye banate nahi.

## Hal tak pahuncho

### Example 1: repeat ke andar repeat

`2(a3(b))c` me andar wala repeat 3 notes, bahar wale ka andar 4, aur bahar wala 8 bajata hai. `k = 6` ke liye bahar wale me `k = 2` le kar jaate hain. `a` ek leta hai, phir `3(b)` ki jagah 1 par hain, yaani `b`.

**Kyun ye example?** Do levels dikhate hain ki `k` pehle remainder se aur phir kood kar kaise ghatta hai.

### Brute force

Poora gaana likhna kaam nahi karta: billion ke counts par wo kahin fit nahi hota. Har level par har bracket ko dobara naapne se wo bachta hai, par gehri nesting me wahi kaam hazaaron baar hota hai.

### Optimal

Ek pass aur stack se har bracket ke andar ki bajne wali lambai nikaalo. Har lambai ko 10^18 se upar ek value par rok do, taaki overflow na ho. Phir sheet par chalo. Note `k` me se ek kha leta hai. Bracket par andar ki lambai ko count se guna karo. `k` usse aage ho to ghataao aur closing bracket par kood jao. Warna `k` ko ek copy ke andar ki jagah se badlo aur andar jao.

## Code likho

Input padho, `kthNote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:folded-song-sheet-kth-note-run]]

Time complexity O(length of the sheet) hai aur extra space O(length of the sheet) hai.

Aam galti: count ka sirf ek digit padhna, ya nested lambai ko overflow hone dena.

**Lambi string ki ek jagah padhne ke liye use banana zaroori nahi.**
