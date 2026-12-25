## Samasya

**Fixed array mein bina kisi ko khiskaye waiting line kaise rakhein?**

```text
Input   Output
3 5     0
1 21    1
1 22    21
3       2
1 23    0
2 24    0 3
        24 22 23
```

21 aur 22 kursi 0 aur 1 lete hain. 21 ko serve karne se head 1 par jaata hai. Student 23 (1 + 1) % 3 = 2 par baithta hai, aur beemar student 24 head se pehle wali kursi 0 par, jo naya head ban jaati hai.

## Samasya samjho

- Judne ka jawab kursi number hai, isliye ghera khud output ka hissa hai.
- Full queue dono taraf se judna mana karti hai.

> **Note:** khaali hui queue kursi 0 par wapas nahi jaati; head wahin rehta hai jahan aakhri serve ne chhoda.

## Hal tak pahuncho

### Example 1: chaar kursiyon ka ghera

head 0 ke saath khaali shuru karo. Aage se judne wala kursi 3 par jaata hai aur head 3 ho jaata hai. Peeche judne wala (3 + 1) % 4 = 0 par jaata hai. Ek baar serve: head (3 + 1) % 4 = 0 par jaata hai aur ek student bacha. Agla peeche judne wala kursi 1 leta hai.

**Kyun ye example?** dono tarah ka ghoomna dikhta hai: aage judne par 0 se neeche aur peeche judne par 3 se upar.

### Brute force

Line ko index 0 se order mein rakho aur har serve ya aage judne par sabko khiskao. Order sahi hai, par har step mein utne move lagte hain jitne students.

### Optimal

Sirf head aur count rakho. Aage se i jagah peeche wala student (head + i) % cap par hai. Peeche judna i = count par likhta hai. Aage judna head ko ek kadam peeche le jaata hai, pehle cap jod kar taaki remainder negative na ho. Serve head se padhta hai aur use ek aage karta hai. count rakhne se full aur khaali ka fark aasaan ho jaata hai, jo sirf head aur tail se nahi hota.

## Code likho

Input padho, `queue_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per operation hai aur extra space O(cap) hai.

Aam galti: (head - 1) % cap likhna, jo C mein head 0 hone par -1 deta hai.

**Logon ko nahi, nishaanon ko hilao, aur remainder se ghuma do.**
