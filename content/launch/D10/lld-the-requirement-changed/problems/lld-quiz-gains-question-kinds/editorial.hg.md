## Samasya

**Marking ko questions ke andar le jao, aur quiz mein totals ki jagah facts rakho.**

```text
Input                 Output
9                     yes
add q1 1 one 4 b      yes
add q2 2 many 6 acd   yes
answer asha q1 b      yes
answer asha q2 ca     yes
answer ravi q1 a      yes
answer ravi q2 abc    8
score asha            -3
score ravi            asha ravi
ranking
```

`asha` ko 4 aur 6 × 2 / 3 = 4 milte hain, kul 8. `ravi` ke do answers 0 kamate hain, isliye uske dono penalties kat-te hain, 1 aur 2.

## Samasya samjho

- Purana `Quiz` jaanta hai ki har kism kaise mark hoti hai, isliye har nayi kism use phir kholti hai.
- Penalty is quiz mein question ki jagah ki cheez hai. Question sirf batata hai ki answer kya kamata hai.
- Chalta hua total ek nateeja hai. Key badli to nateeja purana ho gaya.

> **Note:** Jo hua wo rakho. Uska matlab tab nikalo jab koi pooche.

## Hal tak pahuncho

### Example 1: class test jisme ek key galat hai

Question 7 ke 5 marks hain, penalty 2, aur key `b` kehti hai. Teen students `c` likhte hain, isliye har ek ke −2 hain. Teacher key ko `c` karti hai. Rakhi hui koi cheez nahi chhooti, aur har score 5 hai.

**Kyun ye example?** Texts abhi bhi wahan the, isliye nayi key unhe mark kar saki.

### Brute force

Totals rakho, aur sudhaar par saare students par chalo, purane points ghatao aur naye jodo. `clear` ko bhi utna hi dhyaan chahiye, aur ek bhooli hui jagah ranking bigaad deti hai.

### Optimal

Har kism `pointsFor` wali ek class hai. `Quiz` texts rakhta hai aur uska ek chhota method 0 points ko penalty mein badalta hai. `score` jodta hai, `ranking` sort karta hai, aur kuch bhi saath mein badalna nahi padta.

```text
   Quiz ------------------------> «interface» Question
   questions: id -> question,         pointsFor(text)
              penalty                  ^   ^   ^   ^
   answers: student -> id -> text      |   |   |   |
   score, ranking (worked out)         |   |   |   LengthAnswer
                                       |   |   |   (the program's)
                               OneChoice   |   ManyChoice
                                      NumberAnswer
```

## Code likho

Ek `Quiz` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(answers of the student) for a score hai aur extra space O(answers) hai.

Aam galti: Answer milte hi use mark kar dena. Bina sudhaar wale saare samples pass hote hain, aur phir pehla `replaceQuestion` purane points chhod jaata hai.

**Facts rakho, aur numbers ko unse nikalne do.**
