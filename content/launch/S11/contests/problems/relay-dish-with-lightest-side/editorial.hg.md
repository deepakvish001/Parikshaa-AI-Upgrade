## Samasya

**Dish wale satellites me se wo dhoondo jiski sabse badi branch me sabse kam data ho.**

```text
Input       Output
5           3 5
4 1 2 3 5
10101
1 2
2 3
3 4
3 5
```

Satellite 3 ki branches me 5, 3 aur 5 units hain, to strain 5 hai. Satellite 1 aur 5 ka ek hi link hai jo lagbhag sab kuch dhota hai.

## Samasya samjho

- `s` ka ek link tree ki ek poori branch dhota hai.
- `s` ka apna data kisi branch me nahi hota.
- Sirf wahi satellite chun sakte hain jiske liye string me `1` hai.

> **Note:** Dish aur weights na hote to ye tree ka balance point hota. Dish ke saath, sabse achha allowed satellite us point ke sabse paas wala ho, ye zaroori nahi, isliye har allowed satellite ko naapna padta hai.

## Hal tak pahuncho

### Example 1: ek bhaari sira

Line 1, 2, 3 lo jisme data 1, 1, 6 hai aur dish 1 aur 2 par. 1 se ek hi branch hai jisme 7 hai. 2 se branches me 1 aur 6 hain. To satellite 2, strain 6 ke saath jeetta hai.

**Kyun ye example?** Bhaari sira parent side aur child side ko bahut alag bana deta hai.

### Brute force

Har dish satellite se har branch ghoom kar data jodo. 40000 satellites par ye ek billion se zyada steps hain.

### Optimal

Tree ko satellite 1 par root karo aur vertices ko parent pehle wale order me rakho. List par ulta chalte hue har subtree sum parent me jodo aur sabse bada child sum yaad rakho. `s` ke parent wali branch me `total - sum[s]` data hai. `s` ka strain in dono me bada hai. Dish satellites ko number order me check karo aur best sirf strictly chhote strain par badlo.

## Code likho

Input padho, `best_station` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-dish-with-lightest-side-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: parent wali branch bhoolna, ya 32-bit sums lena jab ki total 4 guna 10^10 tak jaata hai.

**Subtree sums ka ek pass har vertex ki har branch bata deta hai.**
