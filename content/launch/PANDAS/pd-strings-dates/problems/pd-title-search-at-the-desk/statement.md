The book list of a school library was typed by many people, so a title may have **extra spaces before and after it**. A student types some text in the search box. A book matches when its title contains that text, **ignoring capital and small letters**. The text is meant exactly as typed: `.`, `+`, `(` and `?` are ordinary characters.

**Write the function `search_titles(titles, query)`.** It gets the titles (text) and the query, and returns the list of matching titles in the given order, each **without its outer spaces** and with its letters unchanged. Spaces inside a title stay.

The program around the function reads the cases and prints the answers.
