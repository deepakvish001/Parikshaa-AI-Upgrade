## Samasya

**Sabse kam start money batao jisse Meena kisi order me saare kaam kar sake.**

```text
Input   Output
4       4
5 -4
2 3
6 -2
1 0
```

Chauthe kaam me kharcha nahi aur 1 chahiye, to wo pehle. Doosre ko 2 chahiye aur wo 3 kamata hai, to wo agla. Teesre ke baad kam se kam 4 rupaye bachte hain, pehle ke baad sirf 1, isliye teesra pehle wale se aage hai. Start money 1, 2, 3 aur 4 banti hai, to jawab 4 hai.

## Samasya samjho

- `need` wo paise hain jo kaam shuru hone se pehle purse me hone chahiye.
- `change` wo hai jo kaam jodta ya ghatata hai.
- Start money poore order ke sabse kharab pal ko sambhaalni chahiye.

> **Note:** Aakhir ke paise start aur saare changes ka jod hain. Order end ko nahi badalta, sirf sabse neeche wale pal ko badalta hai.

## Hal tak pahuncho

### Example 1: ek kamaai wala aur do kharche wale kaam

(need 4, change 2), (need 9, change -8) aur (need 6, change -1) lo. Kamaai wala pehle, to start kam se kam 4. Kharche wale 1 aur 5 chhodte hain, to 5 chhodne wala agla. Use 6 chahiye aur hamare paas 2 extra hain, to 4 kaafi hai. Aakhri ko 9 chahiye aur 1 extra hai, to start 8 hona chahiye.

**Kyun ye example?** Is walk me aakhri kaam jawab tay karta hai, jabki pehla kaam hi start jaisa lag raha tha.

### Brute force

Har order try karo. 100000 kaamon ke orders itne zyada hain ki ye ho hi nahi sakta.

### Optimal

Kamaai wale kaam sirf paise badhate hain, to unhe pehle karna kabhi nuksaan nahi karta. Unme chhota need pehle lo: har ek agle ko aasaan banata hai. Do kharche wale padosi lo, aur `left = need + change`, `spend = -change` maano. Bada `left` pehle rakhne par zyada se zyada `left + spend + other spend` chahiye, jabki ulta order itna ya isse zyada maangta hai. Isliye kharche walon ko `need + change` se sort karo, bada pehle. Phir ek pass me `start = max(start, need - have)` rakho.

## Code likho

Input padho, `smallestPurse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-purse-for-all-errands-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kharche walon ko sirf `need` se sort karna. Jo kaam zyada maangta hai par lagbhag sab kharch kar deta hai, use aksar ruk jaana chahiye.

**Do padosi compare karo, dekho kaunsa order kam maangta hai, aur usi niyam se sort karo.**
