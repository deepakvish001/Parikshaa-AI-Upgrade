## Samasya

**Token counter ke har step par `++` ya `--` ka kaunsa roop sahi number deta hai?**

```text
Input   Output
7 6     7
1       8
1       7
2       8
3       -1
3       -1
2       8 7
```

Token 7 aur 8 diye jaate hain, phir 7 bulaya jaata hai. Cancel 8 wapas leta hai. Uske baad koi wait nahi karta, isliye agle do events `-1` dete hain.

## Samasya samjho

- Issue purani value batata hai, baaki dono nayi value.
- Jis event ko koi waiting na mile wo kuch nahi badalta.

> **Note:** bulaya ja chuka token cancel nahi hota.

## Hal tak pahuncho

### Example 1: ek waiting token

`next_token = 20` aur `serving = 19` se shuru karo. Issue: `next_token++` 20 return karta hai aur 21 chhodta hai. Dobara issue 21 deta hai aur 22 chhodta hai. Call: `++serving` 20 deta hai. Cancel: `--next_token` 21 deta hai aur 21 chhodta hai. Ab `serving + 1` `next_token` ke barabar hai, yaani koi wait nahi karta.

**Kyun ye example?** har step ne alag roop use kiya aur numbers sahi rahe.

### Brute force

Har waiting token array mein rakho, call ke liye aage se aur cancel ke liye peeche se lo. Chalta hai par wo numbers rakhta hai jo do counters pehle hi batate hain.

### Optimal

Waiting tokens hamesha ek lagataar kataar hain. Neeche ka sira `serving + 1` hai aur upar ka `next_token - 1`. `?:` se check karo ki kataar khaali nahi, phir ek sira khiskaao aur wo value return karo jo statement maangta hai.

## Code likho

Input padho, `issue_token` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: dono roop ulte lagana; counters sahi rehte hain par har return hua number ek se galat hota hai.

**Nayi value chahiye to `++` naam se pehle lagao, purani chahiye to baad mein.**
