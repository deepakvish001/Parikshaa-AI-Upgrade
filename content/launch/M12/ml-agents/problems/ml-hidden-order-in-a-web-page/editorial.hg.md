## Samasya

**Har tool call ke liye ajnabiyon ke un pages ko gino jinka text uske arguments mein ja sakta tha, aur un risky calls ko roko jinhe kisi ne dekh samajh kar haan nahi kaha.**

```text
Input       Output
1           run 0
5 4         run 1
00100       stop 1
00100       run 1
00011
00000
00000
01000
00010
00010
00001
00001
01000
1011
-1 -1 0 1
```

Page note se hokar piece 4 mein jaata hai par sealed piece 3 mein nahi, isliye call 0 saaf hai aur call 2 ruka.

## Samasya samjho

- Page ek hi baar gina jaata hai, chahe kitne bhi raaston se aaye.
- Sealed piece kuch andar nahi leta, par uski baat doosre padh sakte hain.
- Purani haan baad mein aaye pages par laagu nahi hoti.

> **Note:** Gate text mein bure shabd nahi dhoondhta. Chaalaak page aise shabd dhoondh lega jo kisi list mein nahi, par wo kahan se aaya ye nahi chhupa sakta.

## Hal tak pahuncho

### Example 1: teen notes

Page 0 note 1 ke liye padha gaya, note 1 note 2 ke liye, aur page 3 note 2 ke liye. Ek baar padhne ke baad note 2 mein page 3 hai aur note 1 mein page 0. Do baar ke baad note 2 mein dono hain. Note 2 wale call ki ginti 2 hai, isliye screen par 1 page ke saath di gayi haan purani hai.

**Kyun ye example?** Pehla page doosre se ek round baad pahunchta hai, isliye ek round par rukne se wo chhoot jaata.

### Brute force

Har call se peeche chalo, jis jis par wo tika hai. 500 calls aur 500 pieces par ye table mein 125 million baar tak dekhna hai.

### Optimal

Sealed pieces ke columns khaali karo aur diagonal par 1 rakho. Table ka khud se product, boolean bana kar, dugni baar padhne ko dhak leta hai; jab tak kuch na badle dohrao, zyada se zyada lagbhag das baar. Pages ki rows guna `uses` batata hai ki kaunsa page kis call tak pahunchta hai. Har column mein positive entries gino.

## Code likho

Input padho, `desk_gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 log n) hai aur extra space O(n^2 + q n) hai.

Aam galti: Pieces par kram se ek hi baar jaana. Notes dobara likhe jaate hain, isliye text chhote numbers ki taraf bhi jaata hai.

**Bharosa is par tikta hai ki text kis raaste aaya, is par nahi ki wo kaisa lagta hai.**
