## Samasya

**Naam ke dikhne wale letters gino aur text ko aise kaato ki koi letter na toote.**

```text
Input                      Output
2                          3
3                          0915 093F 0924 093E 092C
0915 093F 0924 093E 092C   3
2                          0915 093F 002E
0915 093F 0924 093E 092C
```

`0915 093F 0924 093E 092C` ke paanch code points se teen letters bante hain. Do cells mein ek letter aur full stop ki jagah hai.

## Samasya samjho

- Jawab ki ginti poore naam ki hai, sirf paint hue hisse ki nahi.
- Full stop ko apna alag cell chahiye.
- `w = 1` ho aur naam lamba ho to sirf full stop paint hota hai.

> **Note:** Jo text models tay code points par kaat dete hain, unke tukde ke shuru mein akela vowel sign reh jaata hai. Wo dotted circle ki tarah dikhta hai, aur model aisa word dekhta hai jo kisi ne likha hi nahi.

## Hal tak pahuncho

### Example 1: ek chhota naam

`0930 093E 092E 0942` lo aur `w = 1`. `0930` letter 1 shuru karta hai aur `093E` uske saath rehta hai. `092E` letter 2 shuru karta hai aur `0942` saath rehta hai. Do letters, ek cell: text `002E` hai.

**Kyun ye example?** Ye chhota hai, phir bhi isme dono categories ka ek ek mark hai: `093E` ki `Mc` hai aur `0942` ki `Mn`.

### Brute force

Ek letter ko pattern ki tarah likho aur naam ko letters ki list mein kaato. Ye chalta hai, par pattern ko padhna aur badalna mushkil hai.

### Optimal

Code point letter shuru karta hai ya nahi, ye sirf us par aur usse pehle wale par tika hai. Isliye ek hi pass mein starts ki list mil jaati hai. Uski length hi ginti hai. Wo `w` se lambi ho to `starts[w - 1]` par kaato, jo `w - 1` poore letters ke baad ki pehli jagah hai, aur full stop jodo.

## Code likho

Input padho, `fit_on_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf category `Mn` dekhna. Aam sign `093E` ki category `Mc` hai, isliye lagbhag har naam mein letters zyada gin liye jaayenge.

**Dhoondo ki letters kahan shuru hote hain, phir wahin gino aur wahin kaato.**
