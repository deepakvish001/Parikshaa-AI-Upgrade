## Samasya

**Ek sadak jodo ki kul risk sabse kam ho, aur best pairs gino.**

```text
Input   Output
6 6     5 6
1 2
2 3
3 1
1 4
4 5
4 6
```

Gaon 1, 2 aur 3 ek ring hain, aur gaon 5 aur 6 gaon 4 ke neeche latke hain. Ring se shuru hone wali nayi sadak road 1-4 aur 4-5 ya 4-6 me se ek ko cover karti hai, jo 19 me se 14 hataati hai. 5 aur 6 ko jodne se sirf 10 hatta hai.

## Samasya samjho

- Kisi sadak ka risk 0 se bada tabhi hai jab use band karne se zila toot jaaye: yaani bridge.
- Bridge ke ek taraf `s` gaon hon to uska risk `s·(n−s)` hai.
- Nayi sadak khud kabhi bridge nahi hoti, kyunki zila pehle se connected tha.

> **Note:** Do gaon ke beech do sadkein ek doosre ko bachaati hain, isliye search ko wahi sadak chhodni hai jisse wo aayi, wahi gaon nahi.

## Hal tak pahuncho

### Example 1: ek line aur ek side road

Gaon 1-2-3-4 ek line me aur gaon 5, 2 se juda. Risk: road 1-2 ka 4, 2-3 ka 6, 3-4 ka 4 aur 2-5 ka 4. Jod 18 hai. Sabse bhaari path 1 se 4 ya 5 se 4 hai, dono ka weight 14, to jawab 4 aur 2 pairs hai.

**Kyun ye example?** Dono best pairs ka ek sira common hai, aur best path weight se chuna jaata hai, sirf sadkon ki ginti se nahi.

### Brute force

Har pair try karo aur uske liye har sadak band karo. 50000 gaon me ek arab se zyada pairs hain, to ye kabhi khatam nahi hota.

### Optimal

Ek depth-first search bridges aur har tree edge ke neeche ke gaon ki ginti deta hai. a se b ki nayi sadak theek unke beech ke tree path wale bridges saaf karti hai. To bridges ko weight `s·(n−s)` aur baaki tree edges ko 0 do, aur sabse bhaari path nikaalo. Har gaon par children ek-ek karke jodo: nayi branch ko pehle dekhi sab cheezon se pair karo, phir merge karo. Har gaon-pair ek hi baar gina jaata hai, us gaon par jahan dono raaste milte hain.

## Code likho

Input padho, `bestRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-new-road-least-cut-off-pai-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent sadak ki jagah parent gaon chhodna, jisse do parallel sadkein jhootha bridge ban jaati hain.

**Safe edges par 0 weight rakhne se ek tree pass me seedhe gaon-pairs gine jaate hain.**
