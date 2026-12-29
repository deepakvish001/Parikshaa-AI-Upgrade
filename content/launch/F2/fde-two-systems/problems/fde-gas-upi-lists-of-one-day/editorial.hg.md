## Samasya

**2 lists ko UPI reference se compare karo aur sirf woh dikhao jo kisi side par missing hai ya jiska amount alag hai.**

## Samasya samjho

2 systems ki har tulna ke wahi 3 jawab hote hain: sirf pehle mein, sirf doosre mein, dono mein par alag. Inner join sirf aakhri wala dekhta hai. Billing se left join pehla wala jod deta hai. Bank ki extra rows ke liye bank ki side se dekhna padta hai.

> **Note:** "Row missing hai?" aur "amount missing hai?" 2 alag sawaal hain. Pehla sawaal key se poocho.

## Hal tak pahuncho

Maano clerk ne payment enter kiya par amount khaali chhod diya, aur bank ke paas 90300 hai. **Kyun ye example?** Dono systems ko reference pata hai, isliye jawab `'amount differs'` hai. Par `NULL <> 90300` true nahi hota, unknown hota hai, aur `WHERE` us row ko gira deta hai. Jis payment ko sabse pehle dekhna tha wahi list se gayab ho jaata hai.

**Isliye NULL-safe compare karo.** SQLite mein `a IS NOT b` tab true hota hai jab values alag hon, tab bhi jab unme se sirf ek NULL ho.

## Code likho

Pehla tab left join lagata hai aur bank ki apni rows `UNION ALL` se jodta hai. Doosra tab dono lists ko side ke flag ke saath ek ke neeche ek rakhta hai, phir reference par group karta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein billing mein 4 references hain aur bank mein 4. Key se 3 milte hain, unme se 2 ka amount bhi same hai, isliye report mein 3 rows bachti hain.

**Time complexity:** `R` billing rows aur `B` bank rows ke liye `O((R + B) log(R + B))`, har key par index ke saath.

**Aam galtiyan:** khaali amount par `<>`, sirf ek side se dekhna, aur sirf kam aaye paise dhoondhna. Aisi list bhejne se pehle owner ko yeh bhi batao ki kitni rows match hui: usi number se use baaki list par bharosa hota hai.
