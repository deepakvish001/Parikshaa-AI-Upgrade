## Samasya

**Kam calls mein sabko ek baar batao, aur un numbers ka naam do jo bulk call rokte hain.**

```text
Input
1
{"size": 2, "numbers": ["9000000001", "9000000002", "9000000003", "9000000004"], "wrong": ["9000000003"]}

Output
{"not_told": 0, "told": 3, "told_again": 0, "wrong": ["9000000003"]}
```

Galat number wala joda refuse hota hai aur ek ek karke phir jaata hai. Teen logon ko text milta hai, ek number report hota hai.

## Samasya samjho

- Ek number ki list par `422` hi pakka saboot hai ki wo number galat hai.
- `200` batch ko band karta hai. Usme se koi baad ki call mein nahi hona chahiye.
- Refuse hue batch ke dono aadhe mein galat numbers ho sakte hain.

> **Note:** Kuch services bulk call par har entry ka alag jawab deti hain. Tab aadha karna nahi padta, par har jawab padhna padta hai.

## Hal tak pahuncho

### Example 1: aath log, teesra number galat

8 ka batch refuse. 5 se 8 nikal jaate hain. 1 se 4 refuse, 1 aur 2 nikal jaate hain, 3 aur 4 refuse, phir akela 3 refuse aur 4 nikal jaata hai. Kul 7 calls; ek ek karke 9 lagti.

**Kyun ye example?** Batch mein 100 hon to isi tareeke se karib 15 calls lagti hain, 101 nahi.

### Brute force

Har insaan ke liye ek call har galat number dhoond leti hai, par 1000 logon par 1000 calls. Jaanchne wala program iske badle chhupi list dekh leta hai.

### Optimal

Saare poore batches kaam ki list mein daalo. Ek nikaalo aur bhejo. Refuse ho aur usme ek se zyada number hon to uske do aadhe wapas daalo. Ek hi ho to wahi galat hai. Galat number har size par ek baar milta hai, aur har refusal do calls jodta hai.

## Code likho

Input padho, `deliver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n / size + w · log(size)) calls hai aur extra space O(n) hai.

Aam galti: Galat number milne ke baad poora batch phir bhejna. Jo accept hue aadhe mein the unhe text do baar milta hai.

**Sab theek ho tab tak bulk mein jao, aur akeli calls ka kharch sirf gadbad ke aas paas karo.**
