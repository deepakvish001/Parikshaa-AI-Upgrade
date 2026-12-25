## Samasya

**Kaunsi class ek gate ka sabse chhota waiting minute hamesha deti hai?**

```text
Input    Output
6        15 2
1 1 40   15
1 1 15   -1
3 1      40 1
2 1
2 2
3 1
```

Gate 1 ko pehle 40 aur phir 15 milta hai. Show `15 2` print karta hai: sabse chhota minute aur do buses. Call 15 return karta hai, gate 2 khali hai isliye `-1` print hota hai, aur phir gate 1 par sirf 40 bachta hai.

## Samasya samjho

- Buses kisi bhi order mein aati hain, aur calls aane ke beech beech mein hoti hain.
- Barabar minutes alag alag buses hain, isliye kuch merge nahi karna.
- Dono gates ka kuch bhi saajha nahi hai.

> **Note:** khali queue par `top()` aur `pop()` allowed nahi hain, isliye pehle `empty()` check karo.

## Hal tak pahuncho

### Example 1: chhoti bus der se aati hai

Gate minute 12 likhta hai, phir minute 30. Call 12 return karta hai. Ab minute 7 likha jaata hai. Heap mein 30 aur 7 hain aur top par 7 hai, to agli call 7 deti hai aur uske baad hi 30. Haath se sort karne ki zaroorat nahi padi.

**Kyun ye example?** ek value hatne ke baad nayi value aayi, phir bhi order sahi rehna tha.

### Brute force

Saare minutes ek `vector` mein rakho aur har call par sabse chhota dhoondo. 40000 lines mein list mein hazaaron minutes ho sakte hain, aur har call poori list dekhti hai.

### Optimal

`priority_queue` ek heap hai: ye ek sabse aage wali value top par rakhta hai aur har `push` aur `pop` ke baad logarithmic time mein khud theek ho jaata hai. Default mein top sabse badi value hoti hai. Container `vector<int>` ke baad teesra argument `greater<int>` do to ye min heap ban jaata hai. Har board ka apna heap member hai, isliye do boards kabhi mix nahi hote. `call` pehle `top()` padhta hai, phir `pop()` chalata hai, jo kuch return nahi karta.

## Code likho

Ek `EarliestBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: default `priority_queue<int>` use karna, jo sabse der wali bus pehle bulata hai.

**Sabse chhota pehle chahiye to `greater<int>` likho.**
