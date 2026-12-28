## Samasya

**Har shabd ke liye ek head chuno taaki links bina kaate ek tree banayein, root par ek hi shabd ho, aur total sabse bada ho.**

```text
Input     Output
1         22
3         2 0 2
0 4 9 5
0 0 1 0
0 6 0 7
0 2 3 0
```

Shabd 2 ko root sabse zyada pasand hai aur dono padosiyon ko shabd 2, isliye akele chunaav hi 22 wala allowed tree bana dete hain.

## Samasya samjho

- `score[h, m]` mein pehle head hai, phir shabd.
- Root ka link bhi ek arc hai, isliye koi aur link root wale shabd ke upar se nahi ja sakta.
- Diagonal aur column 0 ka kachra kabhi total mein nahi aana chahiye.

> **Note:** Links na kaatne wala rule na ho to problem ko doosra tareeka chahiye. Rule ke saath spans kaafi hain.

## Hal tak pahuncho

### Example 1: teen shabd

Maan lo shabd 1 sabse upar hai, 1 se 3 ka score 5 hai aur 3 se 2 ka 4. 1 se 3 ka link span 1 se 3 ko band karta hai. Uske neeche shabd 2 baayein se 3 par tika hai. Isliye hisse "akela 1" aur "3 par tika 2" shabd 1 aur 2 ke beech milte hain, aur total 9 hai.

**Kyun ye example?** Andar ke shabd dono kinaron mein bant jaate hain, aur wahi bantwara wo cut hai jo hum dhoondhte hain.

### Brute force

Saare heads aazmane mein (n+1)^n chunaav hain, lagbhag 8 shabdon se aage namumkin.

### Optimal

Bina kaate subtree ek bina toote span ko dhakta hai, aur uska baayan aur daayan hissa ek doosre ko nahi chhedte. Isliye har taraf ko alag sambhalte hain. Span ke upar ka link apne score plus do aamne saamne hisson ke sabse achhe cut ke barabar hai. Aadha hissa ek linked span plus uske door wale kinare se aage chalta poora aadha hissa hai. Lengths chhoti se badi bharo; ek length ke saare cuts ek NumPy table hain. Cuts yaad rakho, phir wapas neeche chal kar heads padho.

## Code likho

Input padho, `best_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Root ko line ka aam pehla shabd bana dena. Tab wo kai shabd jama kar leta hai aur total zyada aata hai.

**Har shabd ke saathiyon ko baayein aur daayein mein baanto, baaki kaam spans karte hain.**
