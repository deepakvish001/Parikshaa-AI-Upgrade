## Samasya

**Aisa register rakho jisme nested trials cancel ya keep ho sakein.**

```text
Input      Output
10         1
set 5 10   2
begin      1
set 5 7    10
begin      1
set 8 4
commit
stocked
rollback
get 5
stocked
```

Kisi trial se pehle dawa 5 ki quantity 10 hai. Bahar wala trial use 7 karta hai, andar wala dawa 8 jodkar commit karta hai. Bahar wala rollback dono ulat deta hai, to sirf dawa 5, 10 ke saath bachti hai.

## Samasya samjho

- Rollback aur commit sirf sabse naye khule trial par chalte hain.
- Bahar wala trial khula ho to commit pakka nahi hai.
- Stored value `-1` ka matlab "register me nahi" ho sakta hai.

> **Note:** Poochho ki trials nest hote hain ya nahi, aur nest me commit ka matlab kya hai. Yahi do jawab design tay karte hain.

## Hal tak pahuncho

### Example 1: ek dawa ke do edits

Dawa 2 me 30 hai. Trial kholo. Use 40 karo aur (2, 30) note karo. Phir 50 karo aur (2, 40) note karo. Rollback pehle sabse naya note leta hai: wapas 40, phir wapas 30. Ulte kram me ye 40 par ruk jaata.

**Kyun ye example?** Ek dawa do baar edit ho to dikhta hai ki ulatne ka kram matter karta hai.

### Brute force

Har begin par poora register copy karo. 100000 dawaon aur 50000 trials par ye billions of copies hai, chahe kuch edit na hua ho.

### Optimal

Quantities aur stocked dawaon ki ginti rakho. Notes ka log aur marks ka stack rakho. Trial ke andar edit pehle dawa aur purani value note karta hai. `begin` log ki lambai push karta hai. Rollback us lambai tak notes pop karke har purani value wapas likhta hai. Commit mark pop karta hai; notes rehte hain, aur tabhi phenke jaate hain jab koi trial na bache. Har note zyada se zyada ek baar ulta hota hai.

## Code likho

Ek `StockRegister` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pharmacy-stock-register-with-t-run]]

Time complexity O(1) for each operation, counting each undone edit with the edit that made it hai aur extra space O(q) hai.

Aam galti: har commit par log saaf karna, jisse bahar ka rollback toot jaata hai.

**Jo badla wo yaad rakho, sab kuch nahi.**
