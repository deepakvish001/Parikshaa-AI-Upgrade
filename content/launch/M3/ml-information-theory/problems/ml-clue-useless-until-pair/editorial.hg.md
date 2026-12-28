## Samasya

**Wo do clues dhoondho jo saath mein chhupe card ke baare mein sabse zyada bits batate hain.**

```text
Input     Output
1         0 1 0.000000000 0.000000000 1.000000000 1.000000000
8 3
0 0 0 0
0 0 0 0
0 1 1 1
0 1 1 1
1 0 1 1
1 0 0 1
1 1 0 0
1 1 1 0
```

Clues 0 aur 1 akele kuch nahi batate. Saath mein dikhta hai ki wo alag hain ya nahi, aur wahi card hai: 1 bit.

## Samasya samjho

- Pehle do numbers har clue ko akela jaanchte hain.
- `extra` wo hai jo clue `b` tab jodta hai jab clue `a` pata ho.
- `alone_a` plus `extra` hamesha `together` ke barabar hota hai.

> **Note:** Kam rounds aur zyada values hon to joda asli se behtar dikhta hai: agar har round ka apna alag joda ho, to table kismat se card tay kar deti hai. Asli projects naye rounds par check karte hain.

## Hal tak pahuncho

### Example 1: do coins

Coins 00, 01, 10, 11 girte hain, ek-ek baar, aur card 00 aur 11 par "same" kehta hai. Pehla coin 0 ho to card abhi bhi aadha-aadha hai: 0 bits. Us group mein doosra coin use tay kar deta hai: 1 bit. Doosra group bhi aisa hi hai, isliye extra 1 aur together 1.

**Kyun ye example?** Isse dikhta hai ki akele chhota number hone se clue bekaar nahi ho jaata.

### Brute force

Har jode ke liye dictionaries lekar rounds par chalo. 120 clues aur 3,600 rounds par ye 7,140 jode aur lagbhag 26 million rounds ki ginti hai, plain Python mein bahut dheema.

### Optimal

Information hai clue ki entropy plus card ki entropy minus dono ki saath wali entropy. Entropy ko sirf counts chahiye. Isliye values ko ek poore number mein badlo, pehli value guna base plus doosri value, aur `np.bincount` se gino. Card ki entropy ek hi baar chahiye. Jeetne wale ka `extra` `together` minus `alone_a` hai.

## Code likho

Input padho, `best_clue_pair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m^2 n) hai aur extra space O(n) hai.

Aam galti: Sirf sabse achha akela clue rakhna aur uska partner dhoondhna. Sample 1 mein isse clue 2 bachta hai, aur joda 0, 1 kabhi try hi nahi hota.

**Team ko uske saath khelne se jaancho.**
