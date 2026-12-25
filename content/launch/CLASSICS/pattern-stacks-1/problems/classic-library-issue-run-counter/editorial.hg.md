## Samasya

**Har naye number ke baad batao ki aaj par khatam hone wale kitne lagataar dino ka number aaj se zyada nahi tha.**

```text
Input     Output
4         1 1 2 4
5 3 4 6
```

Numbers 5, 3, 4, 6 hain. Din 1 aur 2 ka run 1 hai. Din 3 peeche 3 tak pahunchta hai. Din 4 apne se pehle har din se bada hai, to uska run 4 hai.

## Samasya samjho

- Run me aaj ka din hamesha gina jaata hai, to wo kam se kam 1 hai.
- Barabar numbers run me aate hain.
- Har answer turant chahiye, to baad ke din nahi dekh sakte.

> **Note:** Jo din kisi naye din se bada nahi, wo aage kabhi run nahi rok sakta. Uska run le kar use bhool sakte hain.

## Hal tak pahuncho

### Example 1: ek giravat aur wapsi

7, 2, 2, 5 lo. 7 run 1 ke saath rakha gaya. Pehla 2 bhi run 1 ke saath. Doosra 2 pehle wale ko hata kar run 2 paata hai. 5 us entry ko hata kar 2 jodta hai aur run 3 paata hai. Wo 7 par rukta hai.

**Kyun ye example?** Isme barabari hai, rakhe hue dino ke upar se jump hai, aur ek bada din jo run khatam karta hai.

### Brute force

Saare numbers rakho aur aaj se peeche chalo jab tak wo bade na hon. Numbers badhte rahein to har din shuru tak jaata hai, 100000 dino me karib 5 billion steps.

### Optimal

Dino ka stack unke run ke saath rakho, numbers neeche se upar strictly ghatte hue. Naye din ka run 1 se shuru karo. Jab tak top bada nahi, use pop karke uska run jodo. Naye din ko push karo. Har din ek baar andar aur ek baar bahar, to saare calls milakar O(n). Interviewer aage previous greater element pooch sakta hai, wahi stack lagta hai.

## Code likho

Input padho, `addDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-issue-run-coun-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf chhote numbers pop karna. Tab barabar wala din reh jaata hai aur run chhota ho jaata hai.

**Jo aage kabhi kaam nahi aayega, wo stack se jaata hai aur apni ginti de jaata hai.**
