It is sports day at Shanti Niketan school, and Rawat sir, the PT teacher, is lining up `n` students for a game. Each student holds a card with a number on it. The line goes from the front, card `a[0]`, to the back, card `a[n-1]`.

Rawat sir calls out a number `x`. Then the line changes:

- every student whose card is **smaller than `x`** moves to the front part of the line;
- every student whose card is **equal to `x`** stands in the middle part;
- every student whose card is **bigger than `x`** moves to the back part.

Nobody overtakes anyone of their own part. Inside each part, the students keep the order they had in the old line. This is called a **stable** split.

The number `x` is just called out. It may be on many cards, on one card, or on no card at all. If a part has nobody, it is empty.

**Print the new line, and then the number of students in each of the three parts.**

Write a function `stableThreeWay(a, x, cnt)` (in Python and C: `stable_three_way`) that returns the new line and fills `cnt` with the three sizes. In Python, return the pair `(res, cnt)`. In C, the function also takes `n` and writes the new line into an array `res`. You may use extra arrays; you do not have to work in place.
