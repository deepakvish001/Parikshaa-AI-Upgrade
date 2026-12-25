## Samasya

**Badhti hui list ka top third, uska sabse chhota score aur sum kaise rakhein?**

```text
Input   Output
4       10 10
1 10    30 30
1 30    30 30
1 20    30 70
1 40
```

Ek, do aur teen scores par `k` 1 hai, to group sabse bada score hai. Chautha score `k` ko 2 karta hai, to 40 aur 30 ka sum 70 hai.

## Samasya samjho

- `k` upar round hota hai: 4 scores par group mein 2.
- Dono academies kabhi nahi milti.

> **Note:** sum 10000 guna 1000000000 tak ja sakta hai, isliye `long long` chahiye.

## Hal tak pahuncho

### Example 1: border khisakta hai

6 jodo: group {6} hai. 2 jodo: 6 se chhota hai, to baaki mein gaya. 9 jodo: 6 se bada hai, group mein aaya, aur group bada ho gaya, to 6 baaki mein gaya. 8 jodo: 9 se chhota hai, par ab `k` 2 hai, to baaki ka sabse bada, 8, upar aata hai.

**Kyun ye example?** ek score ne item neeche dhakela aur doosre ne upar kheencha.

### Brute force

Har naye score ke baad sab sort karo aur sabse bade `k` jodo. 30000 scores par ye bahut slow hai.

### Optimal

Top group min-heap mein rakho, to uska top hi cut hai, aur baaki sab max-heap mein. Naya score cut se bada ho to group mein, warna baaki mein. Phir tops ko tab tak idhar udhar karo jab tak group mein `(n + 2) / 3` items na hon, har move par sum badalte hue. Isse group ka har item baaki ke har item se chhota nahi hota, aur har score O(log n) leta hai.

## Code likho

Ek `Selectors` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: har naya score ek hi taraf daal kar sirf sizes theek karna; tab do hisse order mein nahi rehte.

**Do heaps ek border rakhte hain: pehle sahi taraf daalo, phir balance karo.**
