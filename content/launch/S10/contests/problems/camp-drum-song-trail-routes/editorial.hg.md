## Samasya

**Kai L ke liye, ek bahut badi rewrite hui string ke pehle L letters par chalne wale raaste gino.**

```text
Input     Output
2 2 3 3   5
ab        3
a         1
6
a 1 1
a 1 2
a 2 2
b 1 1
b 2 1
b 2 2
4
3
2
```

Song abaab hai. Uske pehle 2, 3 aur 4 beats camp 2 tak 1, 3 aur 5 raaste dete hain, jo poochhe gaye order me print hote hain.

## Samasya samjho

- Har beat par uske tarah ke path par ek step chalna zaroori hai.
- Parallel paths alag alag ginte hain.
- L itna bada ho sakta hai ki beat dar beat chalna namumkin hai.

> **Note:** Tables ko beats ke order me hi multiply karna hai.

## Hal tak pahuncho

### Example 1: paanch beats ka song

a → ab aur b → a ke saath a ka level 3 song, a ka level 2 song aur phir b ka level 2 song hai, yaani aba aur ab. L = 4 ke liye poora aba aa jaata hai. Ek beat bachti hai, to ab ke andar utarkar uska pehla letter lete hain.

**Kyun ye example?** Isse dikhta hai ki prefix kuch poore chhote songs me kaise toot jaata hai.

### Brute force

Song likhkar us par chalna L steps leta hai, aur L 10^18 tak hai.

### Optimal

Kisi tukde ki table har start camp se har end camp ke raaste ginti hai. Ek ke baad ek tukde order me multiply hote hain. Har letter aur level ki table, uske word ki ek level neeche wali tables ka product hai, aur length unka sum, 10^18 se thoda upar rok kar. L ka jawab dene ke liye sirf camp 1 ka row vector rakho. Current word ke hisse left se dekho: hissa bache beats me aata ho to vector ko uski table se multiply karo. Warna use kholo aur ek level neeche yahi karo.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camp-drum-song-trail-routes-run]]

Time complexity O(K · k · n³ + q · K · n²) hai aur extra space O(K · k · n²) hai.

Aam galti: lengths ko overflow hone dena, ya ulte order me multiply karna.

**Rewrite rule ek vishaal product ko products ki chhoti table bana deta hai.**
