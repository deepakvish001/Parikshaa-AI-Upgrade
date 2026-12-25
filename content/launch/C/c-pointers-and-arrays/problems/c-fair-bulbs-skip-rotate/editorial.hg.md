## Samasya

**Array ki har `d`-vi position ki values ko wahin ke wahin rotate kaise karte ho?**

```text
Input           Output
7 1             1 6 3 2 5 4 7
1 2 3 4 5 6 7
2 2 3 1
```

Jagah 2, 4 aur 6 par 2, 4 aur 6 hain. Ek right move 6, 2, 4 deta hai; baaki bulbs nahi hilte.

## Samasya samjho

- Command sirf chune hue bulbs ginti hai: ek move rang ko jhalar par `d` jagah le jaata hai.
- `k` bahut bada ya negative ho sakta hai, par `m` moves sab wapas la dete hain.

> **Note:** sirf chune hue bulbs ki chain badal sakti hai.

## Hal tak pahuncho

### Example 1: paanch chune rang do daayein

Chune rang 1 2 3 4 5 lo aur `k = 2`. Saare ulto: 5 4 3 2 1. Pehle do ulto: 4 5 3 2 1. Baaki teen ulto: 4 5 1 2 3. Aakhri do rang ab aage hain, jaisa do right moves se hona chahiye.

**Kyun ye example?** teen reversals dono blocks ko bina extra array ke nayi jagah par rakh dete hain.

### Brute force

Chain ko ek jagah khiskao, `r` baar. Har baar `m` bulbs chhoote jaate hain, isliye sabse bade size par ek command das hazaar million steps le sakti hai.

### Optimal

Pehle `r = k % m`. C mein remainder ka sign `k` jaisa hota hai, isliye negative ho to `m` jodo; tab tak `k` ko `long long` rakho. Ek helper chain ko ulta karta hai: pehla pointer, length aur step `d` deke, `i < j` tak `first + i*d` aur `first + j*d` swap karke. Poori chain ulto, phir uske pehle `r`, phir `first + r*d` se shuru hone wale `m - r`. Har command lagbhag `m` swaps leti hai.

## Code likho

Input padho, `spin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(1) hai.

Aam galti: `k` ko `int` mein rakhna, ya maan lena ki negative `k` par `%` non-negative result dega.

**Rotation matlab teen reversals, aur step `d` sirf pointer ki chaal badalta hai.**
