Count the people in a list who can give points, whatever their class is.

The list mixes batters, bowlers, fans, coaches, guests and kinds added later. These classes are **not** related to each other.

**Write the function `tally(people)`.** A person counts if `person.points` exists **and can be called**. **Return a tuple** of three things:

- how many people count,
- the sum of their `points()`,
- the `name` of the one with the most points; on a tie the one earliest in the list; `-` if nobody counts.

Points can be zero or negative. A coach has a plain number called `points`, which cannot be called. A guest gets a `points` function of their own, on the object and not in the class. New classes may appear that you have never seen.
