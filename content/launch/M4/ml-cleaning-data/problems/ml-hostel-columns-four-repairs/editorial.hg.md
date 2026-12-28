## Samasya

**Jin rows mein zaroori baat nahi unke jaane ke baad har column ko uske apne shabd se theek karo.**

```text
Input                   Output
2                       4 5
5 4                     1.000000 10.000000 100.000000 0.000000 1.000000
drop mean median flag   2.000000 20.000000 260.000000 4.000000 0.000000
1 10 100 nan            3.000000 20.000000 260.000000 0.000000 0.000000
nan 90 500 3            4.000000 30.000000 600.000000 0.000000 1.000000
2 nan 260 4             0 3
3 20 nan 0
4 30 600 nan
2 2
drop flag
nan 1
nan 2
```

Row 2 jaati hai kyunki uske `drop` khaane mein gap hai. Uske 90 aur 500 bhi saath jaate hain, isliye bharne wali values 20 aur 260 hain, aur rows 1 aur 5 ko flag milta hai.

## Samasya samjho

- Kisi aur column ka gap row ko kabhi nahi hatata.
- Bharne wali values bachi hui rows se aati hain.
- Flag column gap par 1 hai aur asli value par 0, asli 0 par bhi.

> **Note:** Har ilaaj ki keemat hai. Drop se students kam hote hain, mean ko ek bada bill kheench leta hai, median ko nahi, aur flag ye baat bacha leta hai ki value pata nahi thi.

## Hal tak pahuncho

### Example 1: chaar students

Shabd `drop`, `mean`. Rows (1, 6), (`nan`, 30), (2, `nan`), (3, 8). Doosri row jaati hai. 6 aur 8 ka average 7 hai, isliye table (1, 6), (2, 7), (3, 8) hai.

**Kyun ye example?** Gayi hui row ke saath average 44 / 3 = 14.67 hota, isliye galat kram turant dikh jaata hai.

### Brute force

Har column ki maujood values list mein jamaa karo, sort karo aur bharo. 40,000 khaanon ke liye ye chal jaata hai; bas likhna lamba hai.

### Optimal

`drop` columns ke gaps ka ek mask banao, use har row par jodo, aur baaki rows rakho. Nayi table ke gaps ek baar mark karo aur ye marks sambhal kar rakho. Phir har column ko uski bharne wali value do, ya 0 jab kuch maujood na ho, aur use marks par likho. Aakhir mein `flag` columns ke marks daayein sire par rakho.

## Code likho

Input padho, `repair_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c · log n) hai aur extra space O(n · c) hai.

Aam galti: Bharne ke baad gaps dobara mark karna. Tab tak koi gap nahi bachta, aur har flag 0 ho jaata hai.

**Pehle hatao, phir naapo, phir bharo, aur bharne se pehle marks bacha lo.**
