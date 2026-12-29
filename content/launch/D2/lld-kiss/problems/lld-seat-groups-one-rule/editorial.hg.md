## Samasya

**Paanch special case ki jagah ek niyam se kisi bhi size ke group ko bithao.**

```text
Input        Output
6            1 1 5
hall 2 6 4   1 6 6
seat 5       2 1 4
seat 1       -
seat 4       0 0
seat 2
free
```

6 ki row mein size 5 ka apna case nahi tha. Ek niyam se use seat 1 se 5 milti hai, aur baaki groups bachi hui jagah bharte hain.

## Samasya samjho

- Paancho purane case ek hi cheez dhoondhte hain: saath-saath free seats.
- Row jitna bada group special nahi hai. Wo bas aisi jagah hai jo seat 1 se shuru hoti hai.
- Caller apni di hui ya mili hui list badal sakta hai.

> **Note:** Special case tabhi apni lines ke layak hai jab uska jawab sach mein alag ho.

## Hal tak pahuncho

### Example 1: 7 ki row jisme seat 3 li hui hai, aur 4 ka group

Row par ginti 1, 2 chalti hai, li hui seat par 0, phir 1, 2, 3, 4. Seat 7 par wo 4 hoti hai, isliye group seat 4 se 7 par baithta hai. 5 ka group 4 ke saath ant tak pahunchta aur agli row mein jaata.

**Kyun ye example?** Isme ek gap hai, ginti jo phir shuru hoti hai, aur bilkul ant wali jagah.

### Brute force

Har size ke liye loop ek baar aur copy karo. 40 seats ki row mein 40 block ban jaate hain, aur har ek mein galat index ka apna mauka.

### Optimal

Har row ke liye free ya taken ki list rakho. Us par ek ginti ke saath chalo jo li hui seat par aur har nayi row par 0 ho jaati hai. Wo `size` ke barabar ho to seats lo aur return karo. Jagah pakki hone se pehle kuch nahi liya jaata, isliye naakaam khoj koi nishaan nahi chhodti. Ye shape sahi hai kyunki size sirf ek number hai jisse milaan hota hai. Class `lengths` ko copy karti hai aur har `freeSeats` par nayi list banati hai, isliye bahar se koi uski rows nahi badal sakta.

```text
  SeatFinder
  -------------------------------------------
  rows      one list of free / taken for each row
  -------------------------------------------
  seat(size)            -> [row, first, last] or []
  giveBack(row, seat)   -> true / false
  freeSeats()           -> a new list each time
```

## Code likho

Ek `SeatFinder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a group hai aur extra space O(s) hai.

Aam galti: Dhoondhte hue hi seats ko taken likh dena. Group fit na ho to aadhi row li hui reh jaati hai aur wahan koi nahi baithta.

**Jab case ek jaise lagein, to wo value dhoondho jo unhe ek bana de.**
