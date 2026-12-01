**Example 1: an electricity bill.** The bill is `units × rate + fixedCharge`, with units up to 10^6 and rate up to 10^4. Question 1 says the product can reach 10^10, so all three are read into 64-bit boxes. For `45000 12 150`: 45000 × 12 + 150 = 540150.

**Example 2: trip time.** A bus covers `distance` km at `speed` km per hour. Print the time as hours and minutes, cutting any leftover seconds. Two tools meet here: **multiply before dividing** (`distance * 60 / speed`, so no minutes are lost), then **split with `/` and `%`**. For `150 40`: 150 × 60 = 9000, 9000 / 40 = 225 minutes, which is 3 hours 45 minutes. The slider follows this example. (`distance / speed * 60` would give 3 × 60 = 180, losing 45 minutes.)

**Example 3: an average with decimals.** Three marks, 70, 85 and 92, add up to 247. Dividing by `3.0` makes it a double division: 82.333…, printed as `82.33`.

| Example | Input | Process tools | Output |
|---|---|---|---|
| 1 | `45000 12 150` | 64-bit | `540150` |
| 2 | `150 40` | multiply first, `/` and `%` | `3 45` |
| 3 | `70 85 92` | cast to double | `82.33` |
