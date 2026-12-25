## Samasya

**Booklets aati jaati rahen, tab word aur prefix ke sawaal kaise jawab doge?**

```text
Input                 Output
6                     yes
add 7 3 ant art ant   yes
add 2 1 art           2 2 7
find art              ant:1 art:2
prefix a              1 7
both ant art          2 2 7
find art
```

`art` booklets 2 aur 7 mein hai, `ant` sirf 7 mein, to dono ek booklet, 7, mein hain. Aakhri `find` dikhata hai ki kuch nahi khoya.

## Samasya samjho

- Word har booklet ke liye ek baar ginta hai, chahe kitni baar likha ho.
- Jo word har booklet se gaya wo index se bhi gaya.

> **Note:** Map se mila set map ka apna set hai, copy nahi.

## Hal tak pahuncho

### Example 1: word gayab

Booklet 4 `pea pig` ke saath aur booklet 5 `pig` ke saath add karo. Map hai pea: 4, pig: 4 aur 5. 4 hatao. `pea` ki koi id nahi bachi, to key delete karo; `pig` ke paas 5 hai. Ab `prefix p` sirf `pig:1` dikhata hai.

**Kyun ye example?** key delete na karte to `pea:0` dikhta.

### Brute force

Har prefix sawaal par saare words ko `startsWith` se jaancho. 60000 words aur 34000 sawaalon ke saath do arab checks.

### Optimal

`TreeMap` mein word se sorted ids rakho, aur hatane ke liye id se uske words ka set. `s` se shuru hone wale saare words sorted keys ka ek block hain, `s` se lekar `s` ke baad `{` tak, jo `z` ke agla character hai. `subMap` wo block view ke roop mein deta hai, aur teen entries ke baad ruk jao. Do words ke liye ek id set copy karo, phir `retainAll`.

## Code likho

Ek `Index` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((q + W) log W) plus the copies for both hai aur extra space O(W) hai.

Aam galti: index ke set par seedha `retainAll` chalana, jo chupchaap ids delete karta hai.

**View padhna sasta hai aur edit karna khatarnak.**
