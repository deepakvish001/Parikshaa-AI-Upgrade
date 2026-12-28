## Samasya

**Har listener row ke liye asli speaker rows ki values ko softmax weights se milao; speakers doosri sequence ho sakte hain ya khud listeners.**

```text
Input            Output
1                15.000000
1 2 1 3 2 1 1    12.500023
2
0.0000
1.0986
1.0000 10.0000
0.0000 20.0000
9.0000 99.0000
1.0000
1.0000
0.0000
0.0000
1.0000
```

Teesra speaker khaali hai, isliye uska bada value 99 kabhi nahi ginta. Query 0 baaki dono ko barabar pasand karti hai, jisse 15 aata hai; doosri query pehle speaker ko teen guna chahti hai, jisse lagbhag 12.5 aata hai.

## Samasya samjho

- `n` aur `m` alag hain, `d` aur `e` bhi: sirf key size `k` common hai.
- `lengths` speaker rows ginta hai, har call ke liye ek number.
- `None` hone par queries, keys aur values teeno unhi rows se bante hain.

> **Note:** Translator mein listeners wo words hain jo likhe ja rahe hain, aur speakers source sentence ke words.

## Hal tak pahuncho

### Example 1: ek listener, do speakers

Query 2, keys 1 aur 0, k = 1, values 5 aur 9. Scores 2 aur 0 hain. Weights 0.8808 aur 0.1192 hain. Output 0.8808 · 5 + 0.1192 · 9 = 5.4768 hai.

**Kyun ye example?** Isse dikhta hai ki output hamesha sabse chhoti aur sabse badi value ke beech rehta hai.

### Brute force

Calls, listeners aur speakers par loop chalao. 1500 listeners aur 1400 speakers mein bees lakh jode hain, har ek mein 14 products: plain Python ke liye bahut dheema.

### Optimal

Source ek baar tay karo: speakers, ya wo na hon to listeners. Teen matrix products Q, K aur V dete hain, ek aur product saare scores deta hai, shape (b, n, m). k ke root se divide karo. Column numbers ko lengths se compare karo, khaali columns mein minus infinity rakho, aakhri axis par softmax lo aur V se multiply karo.

## Code likho

Input padho, `listen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b n m (k + v)) hai aur extra space O(b n m) hai.

Aam galti: Khaali scores ko 0 kar dena. Softmax 0 ko bhi asli weight deta hai; sirf minus infinity 0 banta hai.

**Listeners se rows banti hain, speakers se columns, aur khaali jagah columns mein hoti hai.**
