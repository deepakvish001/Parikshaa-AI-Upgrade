## Samasya

**Har kitaab ka shelf n nodes par rakho, aur jo nodes chalu hain unse reads aur writes ka jawab do.**

```text
Input            Output
9                stored v1 calls 3
3 2 2            stored v2 calls 3
write atlas A4   C7 v2 calls 2
down 2           - v0 calls 2
write atlas C7   C7 v2 calls 3
up 2
read atlas 2
read poems 0
down 0
read atlas 0
```

Node 2 version 2 ke samay band tha aur ab bhi `A4` rakhta hai. Read ko node 2 se `A4` aur node 0 se `C7` milta hai; version 2 bada hai, isliye wo `C7` kehta hai.

## Samasya samjho

- `w` batata hai kitni copies se write safal hai, `r` batata hai kitne jawabon se read safal hai.
- Jo node chalu hai aur jiske paas kuch nahi, usne bhi jawab diya hai. Chup rehna alag baat hai.
- Fail hua write mita hua write nahi hai. Kisi node ke paas wo ho sakta hai, aur baad ka read use dikha sakta hai.

> **Note:** Yahan node 2 ko koi theek nahi karta. Us kitaab ke agle write tak wo purana rehta hai.

## Hal tak pahuncho

### Example 1: paanch nodes

`n` 5, `w` 3, `r` 3 lo. Version 8 likhte samay nodes 0 aur 1 band hain, isliye wo nodes 2, 3 aur 4 par hai. Phir dono laut aate hain. Node 0 se read 0, 1 aur 2 se poochta hai. 2 jawab purane hain, 1 me version 8 hai, aur read version 8 lautata hai.

**Kyun ye example?** 3 + 3, 5 se zyada hai, isliye koi bhi 3 nodes lo, unme ek aisa hoga jisne write rakha tha. Wahi ek node kaafi hai, agar tum versions milao.

### Brute force

Saare writes rakho, us samay ke chalu nodes ke saath, aur har read par peeche dekho. 2000 lines par har read lambi history par chalta hai.

### Optimal

Copies nodes ke paas hi rehne do. Write sab nodes ko jaata hai aur `True` ginta hai. Read `start` se chalta hai, `None` chhodta hai, aur jawab number `r` par sabse bada pair lautata hai.

## Code likho

Ek `Shelves` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per call hai aur extra space O(1) beside the nodes hai.

Aam galti: Pehla jawab lauta dena. Quorum to poora hua, par uska fayda yahi hai ki jawabon me se ek naya hai, aur pehle se pata nahi hota ki kaunsa.

**Quorum pakka karta hai ki sabse nayi copy jawabon me ho; version batata hai ki wo kaunsi hai.**
