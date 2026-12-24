## Samasya

**Tray sabse zyada kitni bharti hai aur kis file se, ye batao.**

```text
Input     Output
4         3 6
4 2 7 6
```

Files 4, 2 aur 6 bina beech me sign kiye rakhi jaati hain, to tray me 3 hoti hain aur 6 ne use 3 banaya.

## Samasya samjho

- `-1` yaani us side file nahi.
- Tray sabse baad me rakhi file wapas deti hai.
- Pehla number ginti hai, doosra file number.

> **Note:** Right file tabhi uthti hai jab uska parent tray se utar chuka ho. Isliye right mod tray ko kabhi nahi bharte.

## Hal tak pahuncho

### Example 1: dono taraf jhuka tree

`5 3 8 -1 4` lo. 5, phir 3 rakho, tray me 2. File 3 ka left nahi, to sign hui aur 4 utha kar rakhi: phir 2. Phir 4 aur 5 sign hui, aur 8 rakhi: 1. Jawab 2 aur file 3.

**Kyun ye example?** Tray do baar size 2 tak pahunchti hai, jo pehli baar wala niyam test karta hai.

### Brute force

Har file ke liye gino kitne ancestors ke left side me wo hai, aur ek jodo. Sahi hai, par lambi line me arabon steps lagte hain.

### Optimal

Clerk jaisa karo. Ek stack rakho. Haath me node ho to push karo, size dekho, aur left jao. Haath khaali ho to node pop karo aur uske right child par jao. Har node ek baar push aur ek baar pop hota hai, to kaam linear hai. File tabhi badlo jab size strictly badi ho.

## Code likho

Input padho, `trayPeak` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clerk-tray-largest-pile-of-fil-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: tree ki height ko jawab maan lena. Right line ki height badi hoti hai aur tray 1 ki.

**Iterative inorder me sirf left chaal stack ko badhati hai.**
