## Samasya

**Camera ko aisi battery aur card se kaise banao jo sirf uske hon aur phir bhi nikaal kar badle ja sakein?**

```text
Input        Output
2 5          ok
10 5         100 10
10 2         ok
shoot 1 8    card full
status 2     100 2
swap 1 2     40 0
shoot 2 10
shoot 1 4
```

Pehla shot battery number ek ke 40 units kharch karta hai. Swap wo battery camera 2 mein le jaata hai, jo 20 aur kharch karta hai. Phir camera 1 ke paas 2 free minutes hain, isliye 4 minute ka shot `card full` deta hai.

## Samasya samjho

- Charge battery object ka hai, camera ki jagah ka nahi.
- Fail hua shot dono parts ko bilkul waisa hi chhodta hai.

> **Note:** program khud `camera.battery` mein assign karta hai, isliye camera level ki apni copy nahi rakh sakta.

## Hal tak pahuncho

### Example 1: aadhi khali battery ko idhar udhar karna

Drain 3 wale do cameras lo. Camera 1 10 minute shoot karta hai, to uski battery 70 ho jaati hai. Swap se camera 2 ko 70 wali battery milti hai aur camera 1 ko full wali. Ab `charge 2 50` 70 wali battery tak pahunchta hai aur 100 par ruk jaata hai. Agar camera 2 ne number khud store kiya hota, to swap se kuch na badalta.

**Kyun ye example?** ye dikhata hai ki state part ke saath jaati hai.

### Brute force

Size, drain, level aur used ki parallel lists bhi utne hi time mein chalti hain, par har command ko saari lists pata honi chahiye, aur battery ke zyada numbers hote hi swap aasani se galat ho jaata hai.

### Optimal

Ye composition hai: `Camera` ke paas ek `Battery` aur ek `Card` hai. Har part apna number sambhalta hai, aur camera kaam aage deta hai, yaani delegation: `charge` battery ko bulata hai, `status` dono se poochhta hai. Parts `__init__` ke andar banao. `battery=Battery()` jaisa default argument ek hi baar evaluate hota hai, to saare cameras ek battery share karte. `shoot` mein pehle dono check karo aur dono pass hone par hi parts badlo.

## Code likho

Ek `Camera` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: card dekhne se pehle battery kharch kar dena, to mana kiya hua shot bhi charge kha jaata hai.

**Parts `__init__` mein banao, aur part ka data copy karne ke bajaye usi se poochho.**
