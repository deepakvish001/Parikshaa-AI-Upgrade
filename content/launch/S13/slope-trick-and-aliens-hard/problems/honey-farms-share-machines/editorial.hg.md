## Samasya

**Farms ke theek `k` alag pairs chuno, har pair zyada se zyada do roads door, jinke gains minus tolls sabse bade hon.**

```text
Input       Output
5 2         17
4 1 6 8 5
1 1
1 2
2 1
2 3
```

Farm 1 aur 3 se 8 milta hai, farm 4 aur 5 se 9. Sabse achha pair, 1 aur 4 jo 10 deta hai, lene par doosre pair ke liye sirf 4 bachta hai.

## Samasya samjho

- Paas wale pairs: parent aur child, ek farm ke do children, ya farm aur uska grandparent.
- `k` exact hai, chahe koi pair total ko kam hi kare.
- Road ka toll har wo pair deta hai jo use karta hai.

> **Note:** Ek hi parent wale do farms ko khud parent ki zaroorat nahi, isliye wo doosre pair ke liye free rehta hai.

## Hal tak pahuncho

### Example 1: chaar ki ek line

Gains 9, 9, 9, 9, tolls 0, 0, 5. Pairs (1, 3) aur (2, 4) 5 dete hain, aur (1, 2) aur (3, 4) bhi. `k = 2` par jawab 36 - 5 = 31 hai, `k = 1` par 18. Doosra pair sirf 13 jodta hai.

**Kyun ye example?** Gains 18 aur 13 girte hain. Fee ko yahi chahiye.

### Brute force

Tree table jisme pairs ki ginti index ho. 40000 farms par ye billions of steps hain.

### Optimal

Pairs, paas wale farms ke graph me ek matching hain, aur size `k` ki matching ki best value `k` me concave hoti hai. Isliye har pair ki fee search karo. Ek fee par farm chaar numbers rakhta hai: partner dhundne wale children ki ginti even hai ya odd, aur kya koi grandchild khud farm ke saath pair banata hai. Dhundne wale do children apna apna road khud bharte hain, isliye unhe kisi bhi kram me jod sakte hain. Har partner aadhi fee deta hai; double paisa use poora number rakhta hai.

## Code likho

Input padho, `bestPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-farms-share-machines-run]]

Time complexity O(n log(n · max toll + max gain)) hai aur extra space O(n) hai.

Aam galti: `k` ki jagah plan me mile pairs ki fee wapas jodna. Barabari me dono alag hote hain.

**Ginti me concave, ginti ke bina simple: us par fee lagao.**
