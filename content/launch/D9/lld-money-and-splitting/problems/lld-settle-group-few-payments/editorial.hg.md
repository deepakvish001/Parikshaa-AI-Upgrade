## Samasya

**Group ke balances rakho, aur unse payments banane ka kaam ek aisi class ko do jo badli ja sake.**

```text
Input                              Output
8                                  ok
group trip                         ok
join asha                          ok
join bala                          ok
join charu                         charu>asha:34 bala>asha:33
spend asha 100 3 charu asha bala   charu>asha:34 bala>asha:33
suggest                            0
settle
balance asha
```

asha ne teen logon ke liye 100 diye. charu par 34 hai, bala par 33, isliye dono asha ko dete hain, bada udhaar pehle. `suggest` aur `settle` wahi list dikhate hain, par record sirf `settle` karta hai.

## Samasya samjho

- Saare balances ka jod hamesha 0 hai, kyunki har call utna hi jodti hai jitna ghataati hai.
- Plan sirf ek list hai. Paisa tab badalta hai jab group use record karta hai.
- 0 balance wale members bhi map mein hain; planner ko unke naam chahiye ho sakte hain.

> **Note:** Step 2 ka har payment kam se kam ek insaan ko 0 par laata hai, isliye payments kabhi members minus ek se zyada nahi hote.

## Hal tak pahuncho

### Example 1: cinema ki shaam ke baad chaar dost

Balances: asha -40, bala -10, charu 40, dev 10. asha ko 40 dene hain aur charu ko 40 milne hain, to ye jodi hai. Phir bala dev ko 10 deta hai. Do payments, aur sab 0 par.

**Kyun ye example?** Do barabar jodiyan ek payment bachati hain jo ek cashier ke saath lagta.

### Brute force

Payments dhoondhna `Group` ke andar likho. Tab tak chalta hai jab tak ek group ko doosra plan na chahiye. Phir usi class mein `if` badhta hai jo paise ki rakhwali karti hai.

### Optimal

Do kaam, do classes. `Group` jaanta hai kaun member hai, har call jaanchta hai aur balance ek hi jagah badalta hai. `FewPayments` ko numbers milte hain aur wo payments return karta hai, isliye use badal sakte ho aur akele test kar sakte ho. `settle` matlab `suggest` aur phir `pay`, to paisa record karne ka ek hi raasta hai.

```text
    Group  --------------------->  «interface» Planner
  join, spend, pay, leave   1      plan(balances) : payments
  balance, usePlanner                 ^             ^
  suggest, settle                     |             |
     |                           FewPayments   FirstCollects
     | returns 0..*                            (the program's)
     v
  Payment (payer, receiver, amount)
```

## Code likho

Ek `Group` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m^3) for a plan hai aur extra space O(m) hai.

Aam galti: Planner ko group ka apna map de dena. Seedhe planner ke saath kisi ko pata nahi chalta. Pehla planner jo kaam karte hue map khaali kare, group ko hi khaali kar deta hai.

**Madad karne wale ko apne data ki copy do, aur data khud badlo.**
