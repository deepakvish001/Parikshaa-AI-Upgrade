## Samasya

**Saari on/off settings ke scores se har part ke gain ke chaar number nikaalo aur batao ki uska sign badalta hai ya nahi.**

```text
Input   Output
1       4.000000 -3.000000 0.500000 0.500000 1
2       6.000000 -1.000000 2.500000 2.500000 1
00 60
10 64
01 66
11 63
```

Part 0 akela ho to 60 ko 64 karta hai, par part 1 ke saath 66 ko 63 kar deta hai. Alone 4 hai, last -3, aur dono average 0.5.

## Samasya samjho

- Gain hamesha aise do runs ko milata hai jinme theek ek part ka farq hai.
- Rows sorted nahi hain, isliye digits padhne padenge.
- 0 wala gain kisi bhi sign mein nahi gina jaata.

> **Note:** Shares ka jod full model ke score minus khaali model ke score ke barabar hota hai. Seedhe means ka jod aksar nahi hota.

## Hal tak pahuncho

### Example 1: teen parts, gains ki ek list

Ek part ke gains hain: 6 jab kuch on nahi, 0 jab koi ek doosra on hai, aur 3 jab dono on hain. Mean 9/4 = 2.25 hai. Random order mein part ek tihaai baar pehla, ek tihaai baar aakhri aur baaki baar doosra aata hai. Share 6/3 + 0 + 3/3 = 3 hai.

**Kyun ye example?** Isse dikhta hai ki mean aur share unhi gains ko do alag tareekon se weight dete hain.

### Brute force

Saare orders chalao. 14 parts par ye 87 billion orders hain, jo kabhi khatam nahi honge.

### Optimal

Har setting ko binary index banao aur scores wahan rakho. Part `j` ke liye, bit `j` off wali settings aur wahi bit on karke, saare gains ek saath milte hain. Agar `s` doosre on hain to share ka weight $s!(k-1-s)!/k!$ hai. Isliye poori table sirf $k \cdot 2^k$ steps leti hai.

## Code likho

Input padho, `part_effects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k 2^k) hai aur extra space O(2^k) hai.

Aam galti: Seedhe mean ko hi share maan lena. Ek ya do parts par dono barabar hote hain, isliye chhoti jaanch ise nahi pakadti.

**Part ka koi ek akela effect nahi hota; batao ki wo kinke saath naapa gaya.**
