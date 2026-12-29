## Samasya

**Items ko ek saath kaam karti stages se guzaaro, har error caller tak pahunchao, aur koi thread chalta mat chhodo.**

```text
Input        Output
2 1 2        5 !over10 10
add 1        left 0
limit 10     -
run 4 12 9   left 0
run
```

4 se 5 aur 9 se 10 banta hai. 12 se 13 banta hai aur kharab hota hai, aur uski error uski jagah par khadi hai.

## Samasya samjho

- `ValueError` ek item ki hai. Koi bhi doosri exception poore run ki hai.
- Kai breakdowns mein sabse pehle item wala maana jaata hai, chahe koi bhi thread tez ho.
- `items` bahut lamba ho sakta hai, isliye padhne wale ko mehsoos hona chahiye ki stages busy hain.

> **Note:** Bounded queue padhne wale ko khud dheema karti hai: bhari ho to `put` sota hai.

## Hal tak pahuncho

### Example 1: bhari hui pipeline mein breakdown

Do stages, room 1, aur stage 2 item 3 par tootti hai. Tab tak item 4 uske aage wait kar raha hai, stage 1 ke haath mein 5 hai aur feeder ke haath mein 6. Stage 2 breakdown aage bhejti hai, flag set karti hai aur 4 aur 5 phenk deti hai. Feeder jaagta hai, flag dekhta hai aur end mark bhejta hai, aur har thread nikal jaata hai.

**Kyun ye example?** Agar phenkna na hota to teen thread hamesha soye rehte.

### Brute force

Ek loop mein har item ko saari stages se guzaaro. Errors wahan aasan hain, par ek slow stage baaki sabko wait karati hai.

### Optimal

Errors usi raaste se jaate hain jisse values. Message good, spoilt ya broken hai, aur end mark line band karta hai. Stage sirf good messages par kaam karti hai aur baaki aage bhej deti hai. Queue kram rakhti hai, isliye sabse pehle item ka breakdown sabse pehle pahunchta hai, bina kisi tulna ke. Queues, flag aur threads `run` mein bante hain, isliye breakdown peeche kuch nahi chhodta.

```text
          Pipeline.run(items): everything below is new in each run

  items --> feeder --[q0]--> stage 1 --[q1]--> stage 2 --[q2]--> run
              ^                 |                 |          collects
              |                 +------ stop -----+          the pairs
              +--- stops reading when the flag is set

  in the queues:  (GOOD, value)  (SPOILT, error)  (BROKEN, error)  END
```

## Code likho

Ek `Pipeline` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity about n times the slowest stage hai aur extra space O(s · room) items on the way hai.

Aam galti: Exception ko ek field mein rakhna aur stage ko khatam hone dena. Caller ko error mil jaati hai, aur feeder bhari hui queue par tab tak sota hai jab tak program kill na ho.

**Jo queue par kaam karna chhode, use queue khaali phir bhi karni hai.**
