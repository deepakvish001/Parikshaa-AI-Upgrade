## Samasya

**Alag strips ke wo ordered pairs gino jinka joined word ring ka cyclic shift ho.**

```text
Input   Output
abc     4
4
ab
c
c
a
```

`abc` me strips `ab` aur `c` se `abc` banta hai, aur `c` ki do copies hain, to 2 pairs. Ulte kram se `cab` banta hai, 2 aur pairs, to jawab 4 hai.

## Samasya samjho

- `ring` circle me padha jata hai, to koi bhi shuru ka letter chalega.
- Dono strips ka kram matter karta hai.
- Alag strips par same word alag-alag gine jate hain.

> **Note:** `ababab` jaisa ring 2 turn ke baad waisa hi dikhta hai, to sirf 2 turns alag joined words dete hain.

## Hal tak pahuncho

### Example 1: ek repeat hone wala ring

Ring `xyxy` aur strips `x`, `yxy` lo. Sabse chhota period 2 hai, to sirf shifts `xyxy` aur `yxyx` alag hain. Pehla `x` + `yxy` hai. Doosra `yxy` + `x` hai. To jawab 2 hai, chahe turns chaar hon.

**Kyun ye example?** Chaaron turns par loop chalane se 4 aata.

### Brute force

Har pair jodo aur do baar likhe ring me dhoondho. 100000 strips par ye lagbhag 10 billion joins hai.

### Optimal

Har chalne wala pair sabse chhote period se neeche ke theek ek shift ke barabar hota hai, jo prefix function se milta hai. Har shift ke liye har wo length `l` try karo jiske liye `l` aur `L - l` dono strips me hon. Har aisi length ko asli letters chahiye, to ye `2S / L` se zyada nahi, aur kaam lagbhag `2S` hai. Strips ko hash se gino, dono tukdon ki ginti guna karo, aur jab dono tukde same word hon to strip ke apne saath wale pairs hatao.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-decal-strips-cover-rim-run]]

Time complexity O(L + S) hai aur extra space O(L + S) hai.

Aam galti: repeat hone wale ring par saare `L` turns try karna.

**Har alag joined word ek baar gino, aur loops ko input ki total length se bandha rakho.**
