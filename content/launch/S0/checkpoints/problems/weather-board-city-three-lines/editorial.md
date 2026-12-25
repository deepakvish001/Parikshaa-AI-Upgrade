## Problem

**Print the three-line weather board for the given city.**

```text
Input        Output
Pune 31 60   == Pune ==
             Temp: 31 C
             Humidity: 60%
```

The city is Pune, so line 1 is `== Pune ==`. The temperature 31 goes in line 2 and the humidity 60 in line 3.

## Understand The Problem

- `city` is one word.
- `temp` is followed by a space and the letter `C`.
- `hum` is followed at once by `%`.

> **Note:** The two signs `==` have one space between them and the city on each side.

## Coming Up With The Solution

### Example 1: a hill town

For Ooty with temperature 14 and humidity 82, the board reads `== Ooty ==`, then `Temp: 14 C`, then `Humidity: 82%`. Only the three values changed.

**Why this example?** It shows that the labels stay fixed while the values move in.

### Brute force

You could build each line piece by piece by joining small strings. That is correct, but it is longer than printing each line directly.

### Optimal

Look at the sample and mark what never changes. Type that text exactly. Put `city`, `temp` and `hum` in the gaps. In Python a comma inside `print` adds a space, so join the humidity and `%` with `+`.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:weather-board-city-three-lines-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: printing `60 %` with a space before the sign.

**Fixed text is copied, values are placed, and every space counts.**
