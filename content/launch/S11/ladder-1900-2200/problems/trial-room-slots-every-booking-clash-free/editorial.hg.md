## Samasya

**Har booking ko D me se ek slot do taaki kisi ki do bookings ek slot me na hon.**

```text
Input   Output
3 2     2 1 2 1 2 1
1 1
1 2
2 2
2 3
3 3
3 1
```

Sample 1 me har aadmi ki do bookings hain. Bookings chhe ka ek band walk banati hain, aur unhe baari-baari lene par har aadmi ko har slot me ek booking milti hai.

## Samasya samjho

- Booking ek assistant aur ek customer ke beech ki line hai.
- Har aadmi ki theek `D` bookings hain, to `D` slots chahiye aur kisi ke liye koi slot khaali nahi chhoot sakta.
- `D` do ki power hai.

> **Note:** Har aadmi har slot me bhara hota hai, isliye greedy chunav aasani se phans jata hai.

## Hal tak pahuncho

### Example 1: do assistants, do customers

D = 2 aur bookings (1,1), (1,2), (2,2), (2,1) lo. Assistant 1 se customer 1, wapas assistant 2, phir customer 2, aur wapas assistant 1 tak chalo. Chali hui bookings ko hisse 1, 2, 1, 2 me daalo. Har aadmi ko har hisse me ek booking milti hai.

**Kyun ye example?** Isse dikhta hai ki walk par chalte hue kisi aadmi par ek aane aur ek jaane wali booking alag hisson me jaati hai.

### Brute force

Booking-booking slot try karo aur phansne par peeche jao. Chunav ki ginti exponential badhti hai.

### Optimal

Har aadmi ki bookings even hain, to kisi bhi aadmi se shuru hua walk wahin ruk sakta hai jahan se chala tha. Assistant aur customer baari-baari aate hain, to har band walk ki lambai even hai. Uski bookings baari-baari do hisson me daalo. Kisi aadmi se guzarne par dono hisson ko ek-ek booking milti hai, aur pehle aur aakhri kadam se bhi. To har hissa sabko theek D/2 bookings deta hai. Pehle hisse ko neeche ke D/2 slot aur doosre ko baaki do, aur dohrao. log D levels hain, har ek linear.

## Code likho

Input padho, `assignSlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trial-room-slots-every-booking-run]]

Time complexity O(n·D·log D) hai aur extra space O(n·D) hai.

Aam galti: har baar kisi aadmi ki list shuru se dhoondna. D bada ho to linear kaam quadratic ho jata hai.

**Even degree wale regular bipartite graph me band walks degree ko theek aadha kar dete hain.**
