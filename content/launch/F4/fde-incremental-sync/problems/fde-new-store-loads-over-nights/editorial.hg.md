## Samasya

**Poora store kai raaton mein copy karo, phir uske changes ke saath chalte raho, aur beech mein kuch mat khoo.**

```text
Input
1
{"pages": 3, "limit": 2, "takes": 100, "changes": [{"at": 1000, "lot": "G1", "bags": 40}, {"at": 1500, "lot": "G2", "bags": 25}, {"at": 2000, "lot": "G3", "bags": 60}, {"at": 30000, "lot": "G2", "bags": 5}, {"at": 90000, "lot": "G4", "bags": 12}], "nights": [10200, 70200, 130200]}

Output
[{"changes": [10], "lots": ["", "G2"], "portal": {"G1": 40, "G2": 25, "G3": 60}}, {"changes": [10], "lots": [], "portal": {"G1": 40, "G2": 5, "G3": 60}}, {"changes": [70], "lots": [], "portal": {"G1": 40, "G2": 5, "G3": 60, "G4": 12}}]
```

Copy second 10 par shuru hoti hai aur usi raat khatam. Pehli aur doosri dono `changes` calls 10 se poochti hain; teesri 70 se, jab doosri shuru hui thi.

## Samasya samjho

- Copy ek pal ki photo nahi hai. Uske pehle lots aakhri lots se kai raatein purane hain.
- Raat ke ant mein bhara hua page kuch saabit nahi karta: aur bhi ho sakte hain.
- Copy hua lot bik gaya, iska akela nishaan `gone` wali rows hain.

> **Note:** Thoda pehle se poochne ki keemat kuch dohrayi rows hai. Thoda baad se poochne ki keemat customer ka bharosa hai.

## Hal tak pahuncho

### Example 1: teen lots, har raat ek

Raat 1 G1 copy karti hai aur time 5 likhti hai. Raat 2 G2 copy karti hai. Din mein G1 khaali ho jaata hai. Raat 3 G3 copy karti hai, raat 4 ko khaali page milta hai aur wo 5 se changes poochti hai. Jawab kehta hai ki G1 nahi raha.

**Kyun ye example?** Raat 4 ke time se poochte to G1 hamesha portal par rehta.

### Brute force

Poori kahani ek program mein likho jo har raat ke ant mein rukta hai. Padhne mein aasaan hai, par asli program har raat naye sire se shuru hota hai aur uske paas sirf state hoti hai.

### Optimal

State mein `after`, `since` aur `copied` rakho. `since` pehle page se pehle set karo. Jab tak copy khatam nahi, pages padho jab tak chhota page na aaye ya raat ke pages khatam na hon. Phir ghadi padho, changes poocho, har row put ya remove karo, aur tabhi `since` aage badhao.

## Code likho

Input padho, `nightly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per night for m rows received hai aur extra space O(1) in the state hai.

Aam galti: Copy khatam hone par `since` set karna, ye sochkar ki changes wahin se shuru hote hain. Wo pehle page ke saath shuru ho gaye the.

**Pehle time likho, phir copy karo.**
