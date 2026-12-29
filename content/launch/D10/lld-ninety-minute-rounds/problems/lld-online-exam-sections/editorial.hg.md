## Samasya

**Har student ko timed sections se le jaao aur aise result do jo abhi ke questions par chalein.**

```text
Input                        Output
12                           yes
section maths 10             yes
section words 5              yes
add maths q1 choice b 4 1    yes
add words q2 range 10 12 3   yes
start mina                   yes
answer mina q1 b             maths 10
where mina                   words 5
pass 10                      yes
where mina                   yes
answer mina q2 11            4 3 7
next mina
report mina
```

Minute 10 par pehla section band hota hai aur doosra 5 minute ke saath khulta hai. Dono jawab sahi hain, isliye report 4, 3 aur 7 kehti hai.

## Samasya samjho

- Har student ki clock par apni jagah hai; exam sirf plan jaanta hai.
- Section tab bhi khatam ho sakta hai jab koi call na kare, do section bhi.
- Marks aaj ke question par chalte hain, us par nahi jiska jawab diya gaya tha.

> **Note:** `Question` chhupata hai ki marks kaise milte hain, `Sitting` chhupati hai ki time kaise chalta hai, aur `Exam` in dono kaamon ko apne ifs mein nahi bharta.

## Hal tak pahuncho

### Example 1: hostel ka mock test

Do sections, 5 aur 8 minute ke. Tara minute 0 par start karti hai aur minute 7 par lautti hai. Pehla section 5 par khatam hua, isliye doosra 5 par shuru hua aur uske 6 minute bache hain. Wo 9 par chhodti hai, aur 9 uska khatam hone ka minute hai.

**Kyun ye example?** Inme se do time program ko kabhi bataye nahi gaye; wo nikaale gaye.

### Brute force

Ek badi class mein jagah, time aur marks ke maps rakho, aur jawab aate hi marks jodo. Har minute sab students par chakkar lagta hai. Key sudhaarne ka matlab hai dhoondhna kisne jawab diya, purane marks hatana aur naye jodna, aur nayi kism ka question matlab ek aur `if`.

### Optimal

`Sitting` apni jagah, section shuru hone ka minute aur kachche jawab rakhti hai. Ek method use abhi ke minute tak laata hai, aur baaki sab usi se guzarte hain. Report har question se rakha hua text check karwaati hai, isliye badle hue question par kuch theek nahi karna padta. Ranking report aur sitting ke aakhri minute se banti hai.

```text
   «interface»                                      «interface»
    Question <------------- Exam ---------------->  Clock
  check(answer)    0..*      |  sections, start     now()
    ^    ^    ^              |  answer, report
    |    |    |              |  ranking
 Choice Range Essay          v 0..*
         (the program's)   Sitting (one student)
                           catchUp, leave, answers
                             |
                             v 1..*
                           Section: name, minutes, ids
```

## Code likho

Ek `Exam` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(questions) for a report hai aur extra space O(students · questions) hai.

Aam galti: Agla section agli call ke minute par kholna. Chup rehne wale student ko muft mein time mil jaata hai.

**Kachchi baatein rakho, text aur shuru hone ke minute, aur jawab unse nikalne do.**
