## Samasya

**Kaunsi key aur kaunsi class brand aur size dono saath se bats ginti hai?**

```text
Input       Output
4           2
1 mrf 5 2   1
1 mrf 6 1   sold
2 mrf 5     1
3 mrf 5     2
```

Ek hi brand ke size 5 aur 6 do alag entries hain. Sale size 5 ka ek bat le jaati hai, to poochhne par 1 aata hai, aur dono entries abhi hain.

## Samasya samjho

- Har request ke saath naya key object aata hai, isliye map ko andar ka data compare karna hai, address nahi.
- `kinds()` sirf un kinds ko ginta hai jinmein abhi bat hai.

> **Note:** fail hui sale khud key print karti hai, jise record apne aap format karta hai.

## Hal tak pahuncho

### Example 1: khaali hoti shelf

`gm` size 3 ke 2 bats add karo: map mein ek entry hai, ginti 2. Ek becho: ginti 1. Phir becho: ginti 0 hoti, isliye entry hata dete hain aur `kinds()` 0 ho jaata hai. Teesri sale ko koi entry nahi milti, kuch nahi badalta aur `no` ke saath key print hoti hai.

**Kyun ye example?** aakhri line kya bolegi, ye zero wala case tay karta hai.

### Brute force

Kinds ki list rakho aur brand aur size ek ek karke compare karo. Jawab sahi hai, par har request poori list chal sakti hai.

### Optimal

`record BatKey(String brand, int size) {}` likho. Iske `equals` aur `hashCode` dono hisson ko lete hain, isliye `HashMap` naye object se bhi sahi entry dhoondh leta hai. `merge` ek step mein bats jodta hai. `sell` ginti padhta hai, entry na ho to fail karta hai, aur aakhri bat jaane par entry hata deta hai, isliye map ka `size()` hi `kinds()` ka jawab hai.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(k) hai.

Aam galti: key ke liye normal class likhna jismein `equals` aur `hashCode` nahi; program compile ho jaata hai par har lookup miss hota hai.

**Chhoti na badalne wali key ke liye record sabse chhota aur safe raasta hai.**
