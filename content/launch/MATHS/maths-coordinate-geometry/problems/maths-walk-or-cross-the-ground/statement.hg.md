Meera apne school ke hostel gate `(0, 0)` par khadi hai. Recess chhoti hai: wo zyada se zyada `d` kadam chal sakti hai. Point `(x, y)` wali jagah tak pahunchne ke do tareeke hain.

- **Raaste par:** raaste sirf east-west aur north-south jaate hain, to chalna `|x| + |y|` kadam hai. Ise **Manhattan distance** kehte hain. (`|v|` ka matlab `v` bina minus sign ke.)
- **Maidan paar karke:** wo seedhi line me `√(x² + y²)` kadam chalti hai. Ye **straight line distance** hai.

Theek `d` kadam ka chalna allowed hai.

**Jagahon ko teen groups me gino:** raaste par bhi pahunch sakti hai; sirf maidan paar karke pahunch sakti hai; bilkul nahi pahunch sakti.

Function `sortPlaces(d, places)` likho (Python aur C me: `sort_places`) jo teeno counts lautaye.
