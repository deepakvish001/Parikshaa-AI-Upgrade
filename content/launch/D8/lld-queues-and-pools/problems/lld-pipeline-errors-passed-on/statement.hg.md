**`Pipeline` class likho**: items stages ki ek chain se guzarte hain jo ek saath kaam karti hain, errors aakhir mein bahar aate hain, aur koi thread peeche nahi chhoot jaata.

- `Pipeline(stages, room)`: `stages` ek argument wale functions ki list hai. Har stage apne thread mein kaam karti hai aur ek waqt mein ek item ke liye apna function call karti hai. Kisi stage ke aage zyada se zyada `room` items wait kar sakte hain.
- `run(items)` har item ko saari stages se unke kram mein guzaarta hai: ek stage jo return karti hai wo agli ko milta hai. Wo ek list deta hai jisme har item ka ek pair hai, `items` ke kram mein.
  - `(True, value)`: item paar ho gaya, aur `value` wo hai jo aakhri stage ne return kiya.
  - `(False, error)`: kisi stage ne is item ke liye `ValueError` di, aur `error` wahi exception hai. Baad ki stages ye item nahi dekhti; baaki items chalte rehte hain.

**Koi bhi doosri exception breakdown hai.** Tab `run` wahi exception object raise karta hai aur kuch return nahi karta. Agar kai items par breakdown ho sakta ho to us item ki exception maani jaati hai jo **`items` mein sabse pehle** hai, isliye toote hue item se pehle ke items ko ab bhi ant tak jaana hai.

`run` khatam ho, result ke saath ya exception ke saath, to uske shuru kiye saare threads khatam ho chuke hon. Wahi pipeline phir istemal ho sakti hai, breakdown ke baad bhi.

`items` sirf ek baar padha ja sakta hai, ek ke baad ek item, aur bahut lamba ho sakta hai. Use kaam se bahut aage tak mat padho, aur breakdown ke baad padhna band karo.

Standard library istemal kar sakte ho. Class ke aas paas ka program likha hua hai. Stages ek saath kaam na karein, ya koi hamesha wait kare, to wo `STUCK` print karta hai.
