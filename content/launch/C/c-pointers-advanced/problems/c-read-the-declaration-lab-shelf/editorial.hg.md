## Samasya

**Ek hi program mein boxes ke pointers ka array aur poori shelf ka pointer kaise use karen?**

```text
Input       Output
2           2 7 7
1 2 3 4 5   2 11 11
0 7 0 0 0   4
4
1 1 2 2
3 1
2 1 4
3 1
```

Tag 1 doosri shelf ke box 2 ka address rakhta hai, isliye uske through jodne par wo shelf 7 se 11 tubes ho jaati hai.

## Samasya samjho

- `int *tag[20]` mein brackets pehle judte hain: ek array, pointers ka.
- `int (*one)[5]` mein parentheses star ko pehle jodte hain: ek pointer, array ka.

> **Note:** tag address rakhta hai, isliye number ki copy shelf nahi badalti.

## Hal tak pahuncho

### Example 1: address se shelf dhoondhna

Maano int 4 bytes ka hai, to 5 boxes ki shelf 20 bytes ki. Jo box shelves ki shuruaat se 52 bytes baad hai wo shelf number `52 / 20 = 2` par hai, 0 se ginte hue. Bache 12 bytes use us shelf ka box 3 banate hain.

**Kyun ye example?** isse dikhta hai ki ek division se shelf milti hai, bina dhoondhe.

### Brute force

Address ko har shelf aur box ke `&shelf[s][b]` se compare karo. Sahi hai, par 20000 shelves aur 30000 sawaalon par 3000000000 comparisons lag sakte hain.

### Optimal

`tie_tag` `&shelf[s][b]` store karta hai. Saari shelves ek ke baad ek hain, isliye `shelf_of` `shelf` se `box` tak bytes mein doori leta hai aur ek shelf ke size `sizeof shelf[0]` se bhaag deta hai. `shelf_total` pehle pointer follow karta hai, `(*one)[b]`, aur 5 boxes jodta hai. Har sawaal constant time leta hai.

## Code likho

Input padho, `shelf_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: shelf ki lambai ke liye `sizeof(one)` use karna; wo sirf pointer ka size hai. Lambai type mein hai, aur `sizeof(*one)` poori shelf ka size hai.

**Declaration ko naam se bahar ki taraf padho: brackets pehle, jab tak parentheses star ko pehle na bolein.**
