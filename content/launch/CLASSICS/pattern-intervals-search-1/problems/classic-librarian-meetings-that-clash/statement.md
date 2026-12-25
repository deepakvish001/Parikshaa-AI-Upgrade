Meera runs the school library. Her diary has `n` meetings, written in the order in which people asked for them. Meeting `i` begins at minute `start[i]` and ends at minute `end[i]`. She is one person, so she cannot sit in two meetings at the same moment. A meeting that begins exactly when another one ends is fine.

Arrange the meetings **in start order**: smaller start first; for equal starts, smaller end first; if both are equal, the one written earlier first.

**Find the first meeting in this order that clashes with a meeting before it, and report that pair.** Write the function `firstClash(start, end)` (in Python and C: `first_clash`). It returns the diary numbers of the two meetings, the earlier one in start order first, or `0 0` if Meera can attend every meeting.
