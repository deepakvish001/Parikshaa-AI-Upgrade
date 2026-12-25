## Samasya

**Item ki sabse purani sale object ke roop mein aur sabse nayi index ke roop mein kaise nikalein?**

```text
Input    Output
3 2      2 2 2
pen 5    never
soap 2
pen 1
soap
milk
```

`soap` ki ek hi sale record 2 hai, quantity 2 ke saath, to dono sire wahi hain. `milk` kisi record mein nahi, isliye line `never` hai.

## Samasya samjho

- Quantity 0 wala record dono searches chhod deti hain.
- `first` array wala wahi object hona chahiye, aur `last` 0 se ginta hai.

> **Note:** agle sawaal ke liye array ka order waisa hi rehna chahiye.

## Hal tak pahuncho

### Example 1: ant mein khaali record

`gum 2`, `gum 5`, `gum 0` lo. Test pehle do records par true hai. `find` object `gum 2` return karta hai. `findLastIndex` peeche se chalta hai, zero wala record chhodta hai aur 1 deta hai. Program 1, 2 aur 2 print karta hai.

**Kyun ye example?** sabse naya record sale nahi hai.

### Brute force

Saare records par loop chalao, pehla match ek baar yaad rakho aur aakhri match badalte raho. Ye sahi hai aur har sawaal par ek poora pass leta hai, yahan zyada se zyada das lakh steps.

### Optimal

Test ek baar likho: naam same aur quantity 0 se zyada. `find` aage se chalta hai aur item khud deta hai, ya `undefined`, jise `?? null` `null` bana deta hai. `findLastIndex` peeche se chalta hai aur index deta hai, ya -1. Dono array ko na copy karte hain na uska order badalte hain.

## Code likho

Input padho, `lookUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `findLastIndex(sold) || -1` likhna, jo index 0 par baithi sale ko phenk deta hai.

**`find` item deta hai, `findIndex` aur `findLastIndex` jagah.**
