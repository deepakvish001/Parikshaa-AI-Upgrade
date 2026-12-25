## Samasya

**Aisa subject kaise likho jiske observers sunte sunte hi chhod sakte hain?**

```text
Input   Output
4 5     no
1 2     90 1 2 1
1 1     91 1 2
1 2
3 90
3 91
```

Riders 2 aur 1 isi order mein jude, aur 2 ke doosre join ne kuch nahi kiya. Train 90 dono sunte hain; rider 1 odd hai aur chala jaata hai, to train 91 sirf rider 2 tak pahunchti hai.

## Samasya samjho

- Board apne riders ko sirf `Watcher` ki tarah jaanta hai; wo kabhi nahi poochta ki odd kaun hai.
- Judne ka order rakhna hai, aur jo chhod kar dobara jude wo ant mein jaata hai.

> **Note:** `announce` abhi chal hi raha hota hai jab `hear` `leave` call karta hai.

## Hal tak pahuncho

### Example 1: teen odd riders aur ek even

Riders 3, 4 aur 5 judte hain. Board apni list ki copy `3 4 5` banata hai aur copy par chalta hai. Rider 3 sunta hai aur chhodta hai; board chhota hota hai par copy nahi. Rider 4 sunta hai aur rehta hai. Rider 5 sunta hai aur chhodta hai. Agli train sirf rider 4 tak jaati hai.

**Kyun ye example?** ek hi announcement ke dauraan board do baar badla, aur koi chhoota nahi.

### Brute force

Riders ko list mein rakho. Kaam chalta hai, par har join aur leave usme search karta hai, aur copy-on-write list use copy bhi karti hai; 45000 riders aur utne hi badlav par ye arbon steps ban jaate hain.

### Optimal

`LinkedHashSet` daalne ka order yaad rakhta hai aur phir bhi add, find aur remove constant time mein karta hai. Kisi member ko dobara add karne se na set badalta hai na order, aur `join` ko yahi chahiye. `announce` ke liye pehle copy banao aur copy par loop chalao, taaki rider aaram se chhod sake. Copy ka kharcha har message par ek step hai, aur messages limited hain.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + messages) hai aur extra space O(n) hai.

Aam galti: seedha set par loop chalana. Pehla rider jo chhodta hai, loop ka agla step exception phenk deta hai.

**Snapshot ko batao, asli list ko badlo.**
