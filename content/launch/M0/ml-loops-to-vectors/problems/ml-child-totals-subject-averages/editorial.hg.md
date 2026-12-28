## Samasya

**Ek marks table se har bachche ka total aur har subject ka average nikalo.**

```text
Input      Output
2          210.000000 180.000000
2 3        50.000000 80.000000 65.000000
60 70 80   10.000000 20.000000 33.000000
40 90 50   21.000000
3 1
10
20
33
```

Pehle bachche ka 60 + 70 + 80 = 210. Pehle subject mein 60 aur 40 hain, jinka average 50 hai.

## Samasya samjho

- Row ek bachcha hai, isliye `n` totals hain.
- Column ek subject hai, isliye `d` averages hain, har ek `n` se divide hua.

> **Note:** Seekhne wale programs apna data isi roop mein rakhte hain: har example ki ek row aur har naapi hui cheez ka ek column. "Kaunsa axis gayab hoga?" ye sawaal roz kaam aayega.

## Hal tak pahuncho

### Example 1: do dost aur teen games

Pehle dost ke points 4, 1, 7 aur doosre ke 2, 9, 1. Rows mein aage jodne par totals 12 aur 12 hain. Columns mein neeche jodne par sums 6, 10 aur 8 hain, aur 2 doston se divide karke averages 3, 5 aur 4.

**Kyun ye example?** Dost do hain aur games teen, isliye dono jawab ki lambai alag hai aur unhe milaya nahi ja sakta.

### Brute force

Ek ke andar ek do loops har mark par jaate hain, ek baar totals ke liye aur ek baar averages ke liye. 60,000 marks par ye chal jaata hai, par likhne mein lamba aur Python mein dheema hai.

### Optimal

Socho ki kya bachna chahiye. Har bachche ka ek number matlab subjects jud jaate hain, isliye sum axis 1 par chalta hai. Har subject ka ek number matlab bachche jud jaate hain, isliye mean axis 0 par chalta hai. Mean us axis ki lambai se divide karta hai jo gayab hota hai, yaani `n`.

## Code likho

Input padho, `totals_and_averages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(n + d) hai.

Aam galti: `axis=0` ko "har row ke liye" samajhna. Ye us axis ka naam hai jo gayab hota hai, na ki jo bachta hai. Square table ise chhupa deti hai, kyunki tab dono jawab ki lambai same hoti hai.

**Jis axis ko khona hai, usi ka naam lo.**
