Mess committee dishes ke liye votes leti hai. Beech beech mein wo **menu ki chhantai** karti hai: jis dish ke votes kam hain wo bahar ho jaati hai aur bhula di jaati hai.

**Class `MessPoll` likho**, paanch methods ke saath:

- `int vote(String dish)` `dish` ko ek vote deta hai aur uske abhi ke votes return karta hai.
- `int votes(String dish)` uske votes return karta hai, list par na ho to `0`.
- `String top()` sabse zyada votes wali dish deta hai. Tie par wo naam do jo dictionary order mein pehle aata hai. Koi dish na ho to `none`.
- `int drop(int min)` `min` se **kam** votes wali har dish hataata hai aur batata hai ki kitni hataayi.
- `int dishes()` batata hai ki list par kitni dishes hain.

Class ke aas paas ka program likha hua hai.
