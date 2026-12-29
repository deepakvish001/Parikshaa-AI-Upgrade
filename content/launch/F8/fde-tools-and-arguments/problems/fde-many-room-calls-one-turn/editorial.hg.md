## Samasya

**Jitna ho sake saath chalao, bina kisi do calls ko ek doosre ka kaam bigaadne diye.**

```text
Input
1
{"tools": {"room_status": {"reads": [["room", "room"]], "writes": []}, "set_status": {"reads": [], "writes": [["room", "room"]]}}, "calls": [{"id": "c1", "tool": "set_status", "args": {"room": "204"}}, {"id": "c2", "tool": "set_status", "args": {"room": "204"}}, {"id": "c3", "tool": "room_status", "args": {"room": "310"}}], "limit": 1}

Output
[["c1"], ["c2"], ["c3"]]
```

Room 204 ke do writes ko do batches chahiye. Limit 1 ho to free call `c3` ko bhi apna alag batch chahiye.

## Samasya samjho

- Teen jode takra sakte hain: write aur write, write aur read, read aur write.
- Gayab argument dheel dene ki wajah nahi hai. Saare rooms ki list room 204 ko bhi padhti hai.
- Takraane wali calls ka kram model ka kram hai, aur jawab usi par tike hain.

> **Note:** Results phir bhi calls ke kram mein wapas jaate hain, har ek apne ID ke saath, chahe wo kisi bhi batch mein chali ho.

## Hal tak pahuncho

### Example 1: ek floor jo shaadi ke liye taiyaar ho raha hai

Calls hain: saare rooms ki list, room 5 block karo, room 6 block karo, room 9 padho. List batch 1 mein jaati hai. Dono blocks aisa room likhte hain jo list padhti hai, isliye wo batch 2 mein jaate hain, aur aapas mein nahi takraate. Room 9 ka read kisi se nahi takraata aur batch 1 mein aa jaata hai. Lagataar chaar calls ki jagah do batches.

**Kyun ye example?** Isme saare rooms wali ek call hai, do writes saath saath, aur ek baad wali call jo aage aa jaati hai.

### Brute force

Batch ke baad batch bharo: jo calls baaki hain unme se har wo call lo jise koi pehle wali baaki call nahi rokti. Plan wahi aata hai, par har round mein wahi calls dobara dekhi jaati hain.

### Optimal

Har call ke liye likho ki wo kya padhti aur likhti hai, "sab" ke liye ek nishaan ke saath. Use har pehle wali call se milao aur wo aakhri batch yaad rakho jahan takraav hai. Ek batch baad se shuru karo, bhare hue chhodo, aur zaroorat ho to naya kholo.

## Code likho

Input padho, `plan_batches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c^2 · p^2) per case hai aur extra space O(c · p) hai.

Aam galti: Sirf tools ke naam dekhna. "Do alag tools" se kuch pata nahi chalta: guest ko shift karna aur cleaners bhejna do tools hain aur ek room.

**Tool nahi, wo cheez faisla karti hai jise tool chhuta hai.**
