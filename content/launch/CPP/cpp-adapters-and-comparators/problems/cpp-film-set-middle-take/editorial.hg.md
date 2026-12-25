## Samasya

**Takes judte, hatte aur re-rate hote rahein to beech wala take kaise nikalein?**

```text
Input   Output
5       1
S 7     2
S 3     1
S 7     1
X 2     3
R 1 9
```

Teen shots se line 2, 1, 3 banti hai, to take 1. Take 2 jaane ke baad do takes bachte hain aur line mein pehle wala dikhta hai. Take 1 ko 9 karne se take 3 pehle aa jaata hai.

## Samasya samjho

- Takes even hon to neeche wala beech dikhate hain.
- (rating, take) ka jodo do takes ka kabhi same nahi hota.

> **Note:** heap ka size uske live takes ki ginti nahi hai.

## Hal tak pahuncho

### Example 1: khisakta hua take

Ratings 10, 20 aur 30 shoot karo. Neeche wale aadhe mein takes 1 aur 2 hain, upar take 3. Take 1 ko 40 rate karo: uski purani entry dead ho jaati hai aur neeche ek live take bachta hai, upar ek. Nayi entry upar jaati hai, phir take 3 neeche aata hai. Beech wala take 3 hai.

**Kyun ye example?** take ne aadha badla jabki uski purani entry abhi bhi neeche wale heap mein padi hai.

### Brute force

Har line ke baad rakhe takes sort karo. 30000 lines par ye bahut slow hai.

### Optimal

Neeche wala aadha max-heap mein aur upar wala min-heap mein rakho, rating phir take number ke order mein. Har taraf ke live takes khud gino. Hatane par ek ginti ghatti hai aur us take ka version badhta hai, to purani entry baad mein pehchani jaati hai. Tab tak balance karo jab tak neeche utne takes hon jitne upar, ya ek zyada, aur top use karne se pehle dead entries saaf karo. Re-rating matlab hatana aur phir daalna.

## Code likho

Ek `Reel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: balance ke liye heaps ka `size()` lena, ya entry ko uski rating se pehchanna.

**Lazy deletion mein zinda items khud gino aur saaf kiye bina top kabhi mat padho.**
