Tum `(0, 0)` se shuru karte ho aur zyada se zyada `d` kadam chal sakte ho. **Jagahon `(x, y)` ko teen groups me gino: raaste par bhi pahunch sakte ho; sirf maidan paar karke; bilkul nahi pahunch sakte.**

- **Raaste par** (sirf east-west aur north-south) chalna `|x| + |y|` kadam hai: **Manhattan distance**. (`|v|` matlab `v` bina minus sign ke.)
- **Maidan paar karke** seedhi line me `√(x² + y²)` kadam: **straight line distance**.
- Theek `d` kadam chalna allowed hai.

Function `sortPlaces(d, places)` likho (Python aur C me: `sort_places`) jo teeno counts lautaye.
