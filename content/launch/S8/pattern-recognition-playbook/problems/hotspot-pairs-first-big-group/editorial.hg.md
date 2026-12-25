## Samasya

**Wo pehla link batao jiske baad kisi group me kam se kam `k` phones hon.**

```text
Input   Output
5 4 3   4
1 2
3 4
2 1
4 1
```

Link 1 aur 2 ke baad dono groups me 2-2 phones hain. Link 3, phone 2 aur 1 ko jodta hai jo pehle se saath hain. Link 4 dono groups ko jodta hai, to ek group me 4 phones ho jaate hain.

## Samasya samjho

- Group me wo sab hain jahan links se pahuncha ja sake, sirf seedhe padosi nahi.
- Links kram me aate hain, aur jawab usi kram me ek jagah hai.
- Ek hi group ke andar ka link kuch nahi badalta.

> **Note:** Groups sirf judte hain, kabhi toot-te nahi. Isi wajah se har group ka bas ek size rakhna kaafi hai.

## Hal tak pahuncho

### Example 1: do chhote groups aur ek dohraya hua link

6 phones, `k = 4` aur links `1 2`, `3 4`, `2 1`, `4 5`, `5 6` lo. Link 1 ke baad size 2 hai. Link 2 se 2 ka ek aur group banta hai. Link 3 kuch nahi badalta. Link 4 se 3 hota hai. Link 5 se 4, to jawab 5 hai.

**Kyun ye example?** Dohraya hua link dikhata hai ki sizes sirf do alag groups ke liye jodne hain.

### Brute force

Har link ke baad us link se network me search karo aur phones gino. 50000 links ki chain me ye karib 1.25 billion visits hain.

### Optimal

Har group ka ek tree rakho jiske top par leader ho, aur size leader par. Link aane par dono leaders nikaalo. Alag hon to chhote tree ko bade ke neeche latkao aur sizes jodo. Sirf yahi group badla hai, to sirf iska size check karna hai. Search karte waqt raaste chhote karne se har step bahut chhota rehta hai.

## Code likho

Input padho, `firstBig` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hotspot-pairs-first-big-group-run]]

Time complexity O((n + m) · α(n)) hai aur extra space O(n) hai.

Aam galti: ye check kiye bina sizes jodna ki dono leaders alag hain. Tab dohraya hua link kaagaz par group ko dugna kar deta hai.

**Groups jodna aur unka size poochhna union-find ka ishaara hai.**
