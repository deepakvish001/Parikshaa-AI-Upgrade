## Samasya

**Har naye token ka attention output do, jab memory mein sirf pehle `s` aur sabse taaza `w` tokens rehte hain.**

```text
Input       Output
1           10.000000
5 1 1 1 2   15.000000
0           20.000000
0           26.666667
0           33.333333
0
0
1
2
3
4
5
10
20
30
40
50
```

Weights barabar hain to har output ek mean hai. Tokens 1 se 3 aa jaate hain, phir token 4 ke liye token 2 aur token 5 ke liye token 3 nikalta hai, jabki token 1 rehta hai.

## Samasya samjho

- Naya token pehle judta hai, uske baad hi koi nikalta hai, aur wo apne sum mein hamesha hota hai.
- Jab tak memory mein `s + w` se zyada tokens na hon, koi nahi nikalta.
- `s = 0` ho to ye sabse taaza `w` tokens ki seedhi window hai.

> **Note:** Lambe text par khisakne wale models aksar bigad jaate hain jab sabse pehle tokens gayab hote hain, kyunki kaafi attention unhi par tika hota hai. Unmein se kuch ko rakhna lagbhag muft hai.

## Hal tak pahuncho

### Example 1: chhe tokens ki chat

`s = 2`, `w = 2` lo. Token 4 ke baad memory 1, 2, 3, 4 hai. Token 5 token 3 ki row leta hai: 1, 2, 5, 4. Token 6 token 4 ki row leta hai: 1, 2, 5, 6.

**Kyun ye example?** Token 5 ke baad rows kram mein nahi hain, phir bhi sum wahi hai.

### Brute force

Ek list rakho, place `s` ka item hatao aur loops se jodo. 5000 tokens aur 3500 ki memory par ye 10 million se zyada scores hain, har ek `d` ka loop: plain Python mein bahut dheema.

### Optimal

`s + w` rows ek hi baar reserve karo. Shuruaat pehli `s` rows bharti hai. Baad ka har token `i` row `s + (i - s) mod w` mein likhta hai, jo nikalne wale token ki hi row hai. Phir ek matrix product saare scores deta hai. Sabse bada score ghatao, `exp` lo, sum se divide karo aur values ko milao. Jab tak memory bhar rahi hai, sirf istemal hui rows padho.

## Code likho

Input padho, `windowed_outputs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n(s + w)d) hai aur extra space O((s + w)d) hai.

Aam galti: Sabse purane token ko hata dena, chahe wo shuruaat ka ho. Tab window shuruaat ke upar se guzar jaati hai aur jo tokens rehne chahiye the wahi pehle nikalte hain.

**Fixed shuruaat aur khud par likhne wali ring milkar fixed memory mein kabhi na khatam hone wali chat deti hain.**
