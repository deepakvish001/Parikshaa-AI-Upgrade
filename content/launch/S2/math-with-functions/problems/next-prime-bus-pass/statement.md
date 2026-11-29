The city bus depot near Kavya's college has a new rule for student passes. **Every pass number must be a prime number.** A student fills in the number she would like, `n`, on the form.

The clerk then looks for a prime. If `n` is prime, the student gets exactly `n`. If not, the clerk walks up: `n + 1`, `n + 2`, and so on, and gives the first prime she meets.

**For each student, print the smallest prime number that is greater than or equal to `n`.**

Remember that a prime is a number greater than 1 whose only divisors are 1 and itself. So 0 and 1 are not prime, and a student who asks for 0 or 1 gets 2.

Write it with two functions:

- `isPrime(n)` returns true if `n` is prime, and false otherwise;
- `nextPrime(n)` returns the smallest prime that is at least `n`, and it should use `isPrime`.

The answer can be a little bigger than `10^9`. For example, the answer for `n = 1000000000` is `1000000007`.
