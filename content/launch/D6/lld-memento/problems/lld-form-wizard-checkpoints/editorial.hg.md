## Samasya

**Form theek kisi purane pal par wapas ja sake, aur wahan se doosre raaste par chale.**

```text
Input                       Output
9                           yes food
way start any any food      yes
way start stay yes hostel   yes
mark begin                  yes hostel
forward                     stay=yes
back begin                  2
fill stay yes
forward
form
asked
```

`begin` mein `start` page aur khaali form hai. Wapas aane ke baad ek naya jawab hi doosra page kholne ke liye kaafi hai.

## Samasya samjho

- Wizard ki state page **aur** form dono hai. Ek ke bina doosra aisi state hai jo kabhi thi hi nahi.
- Route kisi aur ka hai. Uska aaj ka jawab ek ghante pehle ke jawab ke baare mein kuch nahi batata.
- Checkpoints ek line mein hain. Kisi ek par wapas jaane se uske baad ki line kat jaati hai.

> **Note:** Har checkpoint ek memento hai: wizard banata hai, wizard hi padhta hai, aur kram mein rakha jaata hai.

## Hal tak pahuncho

### Example 1: do raaston wala trip form

`bus=yes` bharo, `m` mark karo, `bus=no` bharo, `n` mark karo. `m` par wapas jao: form `yes` kehta hai aur sirf `m` bacha hai. `food=egg` bharo aur phir `m` par jao: `food` gayab hai.

**Kyun ye example?** Pehli wapsi `mark` wali copy ko test karti hai, doosri `goBack` wali copy ko.

### Brute force

Saare steps likho aur pehle page se dohrao. Har step ke saath kharcha badhta hai, route se phir poochna padta hai, aur rule badal gaya ho to galat page par pahunchte ho.

### Optimal

Checkpoints ki list rakho, har ek mein naam, page aur copy kiya form. `mark` us naam ka purana hataata hai aur end mein jodta hai. `goBack` naam dhoondhta hai, state copy karke nikaalta hai aur uske baad ki list kaat deta hai.

```text
                 asks once a step      «interface»
     Wizard  ----------------------->    Route
  page, fill, form                     next(page, form)
  forward                                  ^
  mark, goBack, marks                      |
       |                               the program's route
       | 0..*  oldest first            (rules may change)
       v
   Checkpoint
   name, page
   copied form
```

## Code likho

Ek `Wizard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) to mark or go back with f fields hai aur extra space O(c · f) for c checkpoints hai.

Aam galti: Checkpoints ko undo steps samajhna aur jis par wapas aaye use hata dena. Checkpoint ek jagah hai, step nahi: us par kai baar aa sakte ho.

**Wo state rakho jo wapas chahiye, wo raasta nahi jo us tak laaya.**
