A festival parade has some floats. Each float has a type, written as one lowercase letter, and floats of the same type **look exactly alike**. The floats are given as a string `floats`, one letter for each float.

Some pairs are banned: a pair `xy` means a float of type `x` must not be **directly in front of** a float of type `y`. The line-up is written from front to back. The ban does not work the other way round.

**Write the function `parade_orders(floats, banned)`.** `banned` is a set of two-letter strings. Return a list of all **different** line-up strings that use every float once and break no ban, in alphabetical order.
